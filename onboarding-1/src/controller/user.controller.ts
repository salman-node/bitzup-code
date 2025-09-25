import { Request, Response } from "express";
import * as bcrypt from "bcrypt";
import { createActivityLog } from '../utility/activity.log'
import { getIplocation } from "../utility/activity.log";
import { randomBytes } from "crypto";
import config from "../config/defaults";
import speakeasy from "speakeasy";
import { globalPrisma, shardPrisma } from "../config/prisma.client";
import { IClientInfo, IUser, IUserPartial } from "../types/models.types";
import { blockedDomains } from "../utility/disposableMail";
import axios from "axios";
import CryptoJS from "crypto-js";
import AWS from "aws-sdk";
import mime from "mime-types";
import {
  checkPassword,
  getToken,
  generateUniqueId,
} from "../utility/utility.functions";
import {
  sendOTPVerificationEmail,
  verifyOtp,
  getClientInfo,
} from "../utility/utility.functions";

// import { RegisterUserEmail } from "../utility/mail.function";
// import { json } from "stream/consumers";

function generate9DigitUID() {
  return Math.floor(100000000 + Math.random() * 900000000);
}


/*----- SignUp -----*/
export const signUp = async (req: Request, res: Response) => {
  try {
    const {
      name,
      email,
      phone,
      country_code,
      password,
      fcm_token,
      source,
      otp,
      device_type,
      referral_id
    }: IUser = req.body;

    if (
      !name ||
      !email ||
      !phone ||
      !country_code ||
      !password ||
      !device_type
    ) {
      // throw new Error('Please provide all field');
      return res
        .status(400)
        .send({ status: "3", message: "Please provide all field" });
    }
    const device_info = JSON.stringify(req.body.device_info) || "{}";

    // Check country
    const country = await globalPrisma.countries.findFirst({
      where: { phonecode: parseInt(country_code) },
    });
    if (!country) {
      return res
        .status(200)
        .send({ status: "0", message: "Country code invalid" });
    }

    // Check Email
    if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
      // throw new Error('Please provide valid email address');
      return res
        .status(200)
        .send({ status: "0", message: "Please provide valid email address" });
    }

    if (typeof phone !== "string") {
      return res.status(200)
        .send({ status: "0", message: "Please provide valid phone number" });
    }

    if (phone.trim().length < 7) {
      return res
        .status(200)
        .send({ status: "0", message: "Please provide valid phone number" });
    }

    //passwrod regex Capital letter + small letter + number + special character
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
    if (!passwordRegex.test(password)) {
      return res.status(200).send({
        status: "0",
        message: "Password should be minimum 8 characters, at least one uppercase letter, one lowercase letter, one number and one special character",
      });
    }

    if (isBlockedEmail(email)) {
      return res.status(200).send({ status: "0", message: 'Sign-up using temporary or disposable email addresses is not allowed. Please use a valid email.' });
    }
    // Check user
    const user_exist = await globalPrisma.users.findUnique({ where: { email }, select: { user_id: true } });
    if (user_exist) {
      return res
        .status(200)
        .send({ status: "0", message: "User already exist" });
    }

    const ip_address = req.headers['x-real-ip'] as string || (req.headers['x-forwarded-for'] as string).split(',')[0];

    // get client information
    const result: IClientInfo | undefined = await getClientInfo(ip_address, device_type, device_info);

    if (!otp) {
      const user_id = await generateUniqueId("U", 12);
      // send OTP email verification
      await sendOTPVerificationEmail(email, result, user_id);
      return res.status(200).send({
        status: "1",
        message: "OTP send to your email plz check",
        data: {
          user_id: user_id,
        },
      });
    }

    var user_id: string;

    user_id = req.body.user_id;

    if (!user_id) {
      return res.status(500).send({ status: "0", message: "internal server error" });
    }

    const verifyOTP = await verifyOtp(user_id, otp);

    // if not verified
    if (!verifyOTP?.verified) {
      // throw new Error(verifyOTP?.msg);
      return res.status(200).send({ status: "0", message: verifyOTP?.msg });
    }


    const tokenString = randomBytes(8).toString("hex");
    // Password hashed
    const hashed_password = await bcrypt.hash(password, config.saltworkFactor);
    // Creating user
    await globalPrisma.users.create({
      data: {
        user_id: user_id,
        name: name,
        email: email,
        phone: phone,
        country: JSON.stringify(country.id),
        token_string: tokenString,
        password: hashed_password,
        uid: generate9DigitUID()
      },
    });
    console.log('user created')

    if (source.toUpperCase() === "APP") {
      await globalPrisma.users.update({
    where: { user_id: String(user_id) },
    data: { fcm_token }
  });
    }
console.log('fcm token updated') 
    const token = await getToken(user_id);

    //update token in db
  await globalPrisma.users.update({
  where: { user_id: String(user_id) },
  data: {
    token,
    login_count: 0,
    otp_count: 0,
    lockout_time: null
  }
});
console.log('token updated')
    await globalPrisma.user_bonus.create({
      data: {
        user_id: user_id,
        bonus_amount: 125,
        validity: 30,
        valid_till: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      },
    });
console.log('user bonus created')
    await globalPrisma.user_bonus_history.create({
      data: {
        user_id: user_id,
        amount: 125,
        type: "Cr",
        description: JSON.stringify('Joining Bonus')
      }
    })
console.log('user bonus history created')
    await createActivityLog({
      user_id: user_id,
      ip_address: ip_address ?? "",
      activity_type: "Login",
      device_type: device_type ?? "",
      device_info: device_info ?? "",
      location: result?.location ?? "",
    });

console.log('activity log created')
    const ipLocation: string = await getIplocation(ip_address);

    if (referral_id) {
      await globalPrisma.user_referrals.create({
        data: {
          referred_user_id: user_id,
          referral_user_id: referral_id
        }
      })
    }
console.log('referral created')
    await createActivityLog({
      user_id: user_id,
      ip_address: ip_address ?? "",
      activity_type: "Sign Up",
      device_type: device_type ?? "",
      device_info: device_info ?? "",
      location: ipLocation
    });

    // await RegisterUserEmail(email, name);
console.log('register email done')
    return res.status(200).send({
      status: "1",
      login: "yes",
      data: {
        user_id: user_id,
        token: token,
      },
    });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ status: "0", message: (err as Error).message });
  }
};

function isBlockedEmail(email: string): boolean {
  const domain = email.split("@").pop()?.toLowerCase() ?? "";
  return blockedDomains.has(domain);
}

export const getReferralCodeURl = async (req: Request, res: Response) => {
  try {
    const { user_id: user_id } = req.body.user;
    if (!user_id) {
      return res.status(200).send({ status: "0", message: "User not found" });
    }
    // const user = await globalPrisma.users.findUnique({
    //   where: { user_id: user_id },
    //   select: {
    //     user_id: true,
    //     referral_url: true,
    //   },
    // });
    // if (user?.referral_url == null) {
    const response = await axios.post(config.BRANCH_URL, {
      branch_key: config.BRANCH_API_KEY,
      data: {
        '$canonical_identifier': `user/referral/${user_id}`,
        'referralCode': `${user_id}`,
        '$og_title': 'Sign Up and get a reward',
        '$og_description': 'Use this referral and get a reward!',
        '$ios_url': `bitzup://referral/${user_id}`,
        '$fallback_url': `https://i.diawi.com/u2nogo`,
      },
    });

    return res.status(200).send({
      status: "1",
      data: {
        referral_code: user_id,
        referral_url: response.data.url,
      },
    });
    // }
    // return res.status(200).send({ 
    //     status: "1",
    //     data: {
    //       referral_code : user?.user_id,
    //       referral_url: user?.referral_url,
    //     },
    //   });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ status: "0", message: (err as Error).message });
  }
};

/*----- LogIn -----*/
export const logIn = async (req: Request, res: Response) => {
  try {
    const {
      email,
      password,
      otp,
      authenticator_code,
      fcm_token,
      source,
      device_type,
    }: IUser = req.body;
    const device_info = JSON.stringify(req.body.device_info) || "{}";
    if (!email || !password || !device_info || !device_type) {
      return res
        .status(200)
        .send({ status: "0", message: "Please provide all field" });
    }

    // Check Email
    if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
      return res
        .status(200)
        .send({ status: "0", message: "Please provide valid email address" });
    }

    //passwrod regex Capital letter + small letter + number + special character
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
    if (!passwordRegex.test(password)) {
      return res.status(200).send({
        status: "0",
        message: "Password should be minimum 8 characters, at least one uppercase letter, one lowercase letter, one number and one special character",
      });
    }
    // check user
    const user = await globalPrisma.users.findUnique({
      where: { email },
      select: {
        name: true,
        email: true,
        user_id: true,
        password: true,
        isAuth: true,
        secret_key: true,
        login_count: true,
        lockout_time: true,
        otp_count: true,
        status: true,
        anti_phishing_code: true,
      },
    });

    // user not present
    if (!user) {
      return res
        .status(200)
        .send({ status: "0", message: "Invalid email address." });
    }
    if (user?.status == 0) {
      return res.status(200).send({
        status: "0",
        message: "Login Disable.",
      });
    }
    // var login_count = user?.login_count
    var otp_count = user?.otp_count
    // check if user is locked out
    if (user?.lockout_time != null && new Date() < user?.lockout_time) {
      return res.status(200).send({
        status: "0",
        message:
          "Your account is locked out until " +
          user?.lockout_time.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })
      });
    } else if (user?.lockout_time !== null && new Date() > user?.lockout_time) {
      // login_count = 0;
      otp_count = 0;
      await globalPrisma.users.updateMany({
        where: { user_id: user.user_id },
        data: {
          login_count: 0,
          otp_count: 0,
          lockout_time: null,
        },
      });
    }

    // check password
    const same_password = await checkPassword(password, user.password);
    if (!same_password) {
      // throw new Error('Please provide correct password');
      // if (login_count + 1 >= 3) {
      //   // adjust this value as needed
      //   const lockoutTime = new Date();
      //   lockoutTime.setMinutes(lockoutTime.getMinutes() + 10); // adjust this value as needed
      //   await globalPrisma.users.updateMany({
      //     where: { user_id: user.user_id },
      //     data: {
      //       login_count: { increment: 1 },
      //       lockout_time: lockoutTime,
      //     },
      //   });
      //   return res
      //     .status(200).send({
      //       status: "0",
      //       message:
      //         "Your account is locked out for 1 minutes due to too many failed login attempts.",
      //     });
      // } else {
      //   //   // increment login count
      //   await globalPrisma.users.updateMany({
      //     where: { user_id: user.user_id },
      //     data: {
      //       login_count: { increment: 1 },
      //     },
      //   });

      // }
      return res
        .status(200)
        .send({ status: "0", message: "Please provide correct password" });
    }
    // console.log('logIn', req.ip)
    const ip_address = req.headers["x-real-ip"] as string || req.headers["x-forwarded-for"] as string;
    console.log('logIn', ip_address)
    // get client information
    const result: IClientInfo | undefined = await getClientInfo(ip_address, device_type, device_info);

    // check verified
    if (!otp) {
      await sendOTPVerificationEmail(email, result, user?.user_id, user?.anti_phishing_code as string);

      // if(!sentOtp?.verified){
      //   return res.status(200).send({
      //     status: "0",
      //     message: sentOtp?.msg,
      //   });
      // }

      return res.status(200).send({
        status: "1",
        message:
          "OTP has been sent to your email.",
        showAuth: user.isAuth === "Active" ? true : false,
        login: 'no'
      });
    }

    if (user.isAuth === "Active") {
      if (!authenticator_code) {
        // throw new Error('Please provide authenticator code');
        return res
          .status(200)
          .send({ status: "0", message: "Please provide authenticator code" });
      }

      const verified = speakeasy.totp.verify({
        secret: JSON.parse(user.secret_key || "").base32,
        encoding: "base32",
        token: authenticator_code,
        window: 1, // Number of 30-second intervals to check before and after the current time
      });

      if (!verified) {
        // throw new Error('Please provide correct authenticator code');
        return res.status(200).send({
          status: "0",
          message: "Please provide correct authenticator code",
        });
      }
    }
    // verify otp
    const verifyOTP = await verifyOtp(user.user_id, otp);
    // if not verified
    if (!verifyOTP?.verified) {
      // throw new Error(verifyOTP?.msg);
      if (verifyOTP?.msg === "Invalid OTP") {
        if (otp_count + 1 >= 3) {
          // adjust this value as needed
          const lockoutTime = new Date();
          lockoutTime.setMinutes(lockoutTime.getMinutes() + 1); // adjust this value as needed
          await globalPrisma.users.updateMany({
            where: { user_id: user.user_id },
            data: {
              otp_count: { increment: 1 },
              lockout_time: lockoutTime,
            },
          });
          return res
            .status(200).send({
              status: "0",
              message:
                "Your account is locked out for 1 minutes due to too many wrong OTP attempts.",
            });
        } else {
          //   // increment login count
          await globalPrisma.users.updateMany({
            where: { user_id: user.user_id },
            data: {
              otp_count: { increment: 1 },
            },
          });
          return res.status(200).send({ status: "0", message: verifyOTP?.msg });
        }
      }
      return res.status(200).send({ status: "0", message: verifyOTP?.msg });
    }


    if (source.toUpperCase() === "APP") {
      await globalPrisma.$queryRaw`
      UPDATE users SET fcm_token = ${fcm_token}
      WHERE user_id=${user.user_id};
    `;
    }

    // delete password from user object
    const logUser = { ...user } as IUserPartial;
    delete logUser.password;
    const token = await getToken(user.user_id);

    //update token in db
    await globalPrisma.$queryRaw`
    UPDATE users SET
    login_count = 0,
    otp_count = 0,
    lockout_time = NULL
    WHERE user_id=${user.user_id};
  `;

    await createActivityLog({
      user_id: user.user_id,
      ip_address: ip_address ?? "",
      activity_type: "Login",
      device_type: device_type ?? "",
      device_info: device_info ?? "",
      location: result?.location ?? "",
    });

    return res.status(200).send({
      status: "1",
      login: "yes",
      data: {
        user_id: user.user_id,
        token: token,
      },
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "3", message: (err as Error).message });
  }
};

export const getuserProfile = async (req: Request, res: Response) => {
  try {
    const { user_id } = req.body.user;
    console.log('getuserProfile', user_id)
    if (!user_id) {
      return res.status(200).send({ status: "0", message: "User not found" });
    }


    const user = await globalPrisma.users.findUnique({
      where: { user_id: String(user_id) },
      select: {
        name: true,
        email: true,
        vip_level: true,
        uid: true,
        withdrawal_password: true,
        status: true,
        fcm_token: true,
        anti_phishing_code: true
      }
    });

    if (!user) {
      return res.status(200).send({ status: "0", message: "User found dead." });
    }

    const db_withdrawal_pass_status = user?.withdrawal_password;
    console.log('db_withdrawal_pass_status', db_withdrawal_pass_status)
    let withdrawal_password = false;
    if (db_withdrawal_pass_status) {
      withdrawal_password = true;
    }
    // console.log('withdrawal_password', user)
    const maskedCode = maskCode(user?.anti_phishing_code || "");
    // console.log('withdrawal_password', withdrawal_password)
    const data = {
      name: user?.name,
      email: user?.email,
      uid: user?.uid,
      vip_level: user?.vip_level || 0,
      status: user?.status,
      withdrawal_password: withdrawal_password,
      anti_phishing_code: user?.anti_phishing_code ? maskedCode : false,
      vip_level_url: "https://bitzup.com/assets/bitzup-vip-levels.pdf",
      termsAndConditions: "https://bitzup.com/assets/terms-of-use.html",
      privacyPolicy: "https://bitzup.com/assets/privacy-policy.html",
      amlPolicy: "https://bitzup.com/assets/aml-cft-policy.html"
    };

    console.log('data', data)

    const safeData = {
      ...data,
      uid: data.uid?.toString()
    };

    return res.status(200).json({ status: "1", data: safeData });
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "3", message: (err as Error).message });
  }
};

export const getUserActivity = async (req: Request, res: Response) => {
  try {
    const { user_id } = req.body.user;
    if (!user_id) {
      return res.status(200).send({ status: "0", message: "User not found" });
    }
    const activity = await shardPrisma.activity_logs.findMany({
      where: { user_id: user_id },
      select: {
        activity_type: true,
        ip_address: true,
        device_type: true,
        device_info: true,
        location: true,
        timestamp: true,
      },
      orderBy: { timestamp: "desc" },
      take: 10
    });
    if (!activity) {
      return res.status(200).send({ status: "0", message: "User not found" });
    }
    res.status(200).send({ status: "1", message: "User found", data: activity });
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "3", message: (err as Error).message });
  }
};

export const setAntiPhisingCode = async (req: Request, res: Response) => {
  try {
    const { user_id } = req.body.user;
    const { anti_phishing_code, authenticator_code } = req.body;
    if (!user_id) {
      return res.status(200).send({ status: "0", message: "User not found" });
    }
    if (!anti_phishing_code) {
      return res.status(200).send({ status: "0", message: "Please provide anti phishing code" });
    }
    if (!authenticator_code) {
      // throw new Error('Please provide authenticator code');
      return res
        .status(200)
        .send({ status: "0", message: "Please provide authenticator code" });
    }

    // anti phishing code regex numner and letter and length 8 -32
    const anti_phishing_code_regex = /^[a-zA-Z0-9]{8,32}$/;
    if (!anti_phishing_code_regex.test(anti_phishing_code)) {
      return res.status(200).send({ status: "0", message: "Anti phishing code should be number and letter only" });
    }

    const user: any = await globalPrisma.users.findUnique({
      where: { user_id: user_id },
      select: {
        name: true,
        email: true,
        user_id: true,
        password: true,
        isAuth: true,
        secret_key: true,
        login_count: true,
        lockout_time: true,
        otp_count: true,
        status: true,
        anti_phishing_code: true,
      },
    });
    if (!user) {
      return res.status(200).send({ status: "0", message: "User not found" });
    }

    if (user.isAuth === "Active") {

      const verified = speakeasy.totp.verify({
        secret: JSON.parse(user.secret_key || "").base32,
        encoding: "base32",
        token: authenticator_code,
        window: 1, // Number of 30-second intervals to check before and after the current time
      });

      if (!verified) {
        // throw new Error('Please provide correct authenticator code');
        return res.status(200).send({
          status: "0",
          message: "Please provide correct authenticator code",
        });
      }
    } else {
      return res.status(200).send({
        status: "0",
        message: "Please enable 2FA authentication first",
      });
    }

    await globalPrisma.users.update({
      where: { user_id: user_id },
      data: {
        anti_phishing_code: anti_phishing_code,
      },
    });


    const maskedCode = maskCode(anti_phishing_code);

    res.status(200).send({
      status: "1",
      message: "Anti phishing code set successfully",
      data: { anti_phishing_code: maskedCode }
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "3", message: (err as Error).message });
  }
};
function maskCode(code: string): string {
  if (code.length <= 2) return "*".repeat(code.length);
  return code.substring(0, 2) + "*".repeat(code.length - 2);
}

export const logOut = async (req: Request, res: Response) => {
  try {
    const { user_id } = req.body.user;
    const { device_type } = req.body;
    const device_info = JSON.stringify(req.body.device_info) || "{}";
    if (!device_type || !device_info) {
      return res.status(200).send({ status: "0", message: "Please provide all field" });
    }
    if (!user_id) {
      return res.status(200).send({ status: "0", message: "User not found" });
    }
    await globalPrisma.users.updateMany({
      where: { user_id: user_id },
      data: {
        token: null,
        token_string: "",
      },
    });

    const ip_address = req.headers["x-real-ip"] as string || req.headers["x-forwarded-for"] as string;

    const location: string = await getIplocation(ip_address);

    await createActivityLog({
      user_id: user_id,
      ip_address: ip_address ?? "",
      activity_type: "logout",
      device_type: device_type ?? "",
      device_info: device_info ?? "",
      location: location
    });

    res.status(200).send({ status: "1", message: "User logged out Successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "3", message: (err as Error).message });
  }
};

/*----- 2FA Authentication Verification  -----*/
export const verifyAuth = async (req: Request, res: Response) => {
  try {
    const { user_id, authenticator_code } = req.body;

    if (!authenticator_code) {
      // throw new Error('Please provide Authenticator code');
      return res
        .status(200)
        .send({ status: "0", message: "Please provide Authenticator code" });
    }

    // check user
    const user = await globalPrisma.users.findFirst({
      where: { user_id: user_id },
    });

    // user not present
    if (!user) {
      // throw new Error('User not found');
      return res.status(400).send({ status: "3", message: "User not found" });
    }

    if (!authenticator_code) {
      // throw new Error('Please provide authenticator code first');
      return res.status(200).send({
        status: "0",
        message: "Please provide authenticator code first",
      });
    }

    const verified = speakeasy.totp.verify({
      secret: JSON.parse(user.secret_key || "").base32,
      encoding: "base32",
      token: authenticator_code,
      window: 1, // Number of 30-second intervals to check before and after the current time
    });

    if (!verified) {
      // throw new Error('Please provide correct authenticator code');
      return res.status(200).send({
        status: "0",
        message: "Please provide correct authenticator code",
      });
    }

    await globalPrisma.users.updateMany({
      where: { user_id: user_id },
      data: { isAuth: "Active" },
    });

    res.status(200).json({
      status: "1",
      data: { email: user.email, token: user.token, date: Date.now() },
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "0", message: (err as Error).message });
  }
};

/*----- 2FA Authentication and Otp Verification  -----*/
export const verifyOtpAuth = async (req: Request, res: Response) => {
  try {
    const {
      user_id: user_id,
      token: token,
      secret_key: secret_key,
    } = req.body.user;
    const { authenticator_code, otp, type } = req.body;

    // user not present
    if (!user_id) {
      // throw new Error('User not found');
      return res.status(400).send({ status: "3", message: "User not found" });
    }

    const upperType = type.toUpperCase();

    if (upperType === "OTP") {
      if (!otp) {
        // throw new Error('Please provide otp');
        return res
          .status(200)
          .send({ status: "0", message: "Please provide otp" });
      }

      // verify otp
      const verifyOTP = await verifyOtp(user_id, otp);

      // if not verified
      if (!verifyOTP?.verified) {
        // throw new Error(verifyOTP?.msg);
        return res.status(200).send({ status: "0", message: verifyOTP?.msg });
      }

      res.status(200).send({
        status: "1",
        message: "OTP verified",
      });
    } else if (upperType === "2FA") {
      if (!authenticator_code) {
        // throw new Error('Please provide authenticator code');
        return res
          .status(200)
          .send({ status: "0", message: "Please provide authenticator code" });
      }

      const verified = speakeasy.totp.verify({
        secret: JSON.parse(secret_key || "").base32,
        encoding: "base32",
        token: authenticator_code,
        window: 1, // Number of 30-second intervals to check before and after the current time
      });

      if (!verified) {
        // throw new Error('Please provide correct authenticator code');
        return res.status(200).send({
          status: "0",
          message: "Please provide correct authenticator code",
        });
      }

      await globalPrisma.users.updateMany({
        where: { user_id: user_id },
        data: { isAuth: "Active" },
      });

      res.status(200).json({
        status: "1",
        data: { user_id: user_id, token: token, date: Date.now() },
      });
    } else if (upperType === "BOTH") {
      if (!authenticator_code) {
        // throw new Error('Please provide authenticator code');
        return res
          .status(200)
          .send({ status: "0", message: "Please provide authenticator code" });
      }

      if (!otp) {
        // throw new Error('Please provide otp');
        return res
          .status(200)
          .send({ status: "0", message: "Please provide otp" });
      }

      const verified = speakeasy.totp.verify({
        secret: JSON.parse(secret_key || "").base32,
        encoding: "base32",
        token: authenticator_code,
        window: 1, // Number of 30-second intervals to check before and after the current time
      });

      if (!verified) {
        // throw new Error('Please provide correct authenticator code');
        return res.status(200).send({
          status: "0",
          message: "Please provide correct authenticator code",
        });
      }

      // verify otp
      const verifyOTP = await verifyOtp(user_id, otp);

      // if not verified
      if (!verifyOTP?.verified) {
        // throw new Error(verifyOTP?.msg);
        return res.status(200).send({ status: "0", message: verifyOTP?.msg });
      }

      await globalPrisma.users.updateMany({
        where: { user_id: user_id },
        data: { isAuth: "Active" },
      });

      res.status(200).json({
        status: "1",
        message: "OTP verified",
        data: { user_id: user_id, token: token, date: Date.now() },
      });
    } else {
      // throw new Error('Invalid verification type');
      return res
        .status(400)
        .send({ status: "3", message: "Invalid verification type" });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "0", message: (err as Error).message });
  }
};

/*----- 2FA Authentication Data  -----*/
export const get2FaAuth = async (req: Request, res: Response) => {
  try {
    const { user_id: userId }: { user_id: string } = req.body.user;

    if (!userId) {
      return res.status(400).json({
        status: "3",
        message: "You are not authorized or user not present",
      });
    }

    const user = await globalPrisma.users.findFirst({
      where: { user_id: userId },
    });

    return res.status(200).json({
      status: "1",
      data: user?.isAuth === "Active" ? true : false,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "0", message: (err as Error).message });
  }
};

/*----- delete 2FA Authentication  -----*/
export const delete2FaAuth = async (req: Request, res: Response) => {
  try {
    const { user_id: userId }: { user_id: string } = req.body.user;
    const { password } = req.body;

    if (!password) {
      // throw new Error('Please provide password');
      return res
        .status(200)
        .json({ status: "0", message: "Please provide password" });
    }

    if (!userId) {
      return res.status(400).json({
        status: "3",
        message: "You are not authorized or user not present",
      });
    }

    // check password
    if (password.length < 6) {
      // throw new Error('Password is too short!');
      return res
        .status(200)
        .json({ status: "0", message: "Password is too short!" });
    }
    // check user
    const user = await globalPrisma.users.findFirst({
      where: { user_id: userId },
    });

    // user not present
    if (!user) {
      // throw new Error('User not found');
      return res.status(400).send({ status: "3", message: "User not found" });
    }

    // check password
    const same = await checkPassword(password, user.password);

    if (!same) {
      // throw new Error('Please provide correct password');
      return res
        .status(200).
        json({ status: "0", message: "Please provide correct password" });
    }
    // lockout user withdrawal for 24 hours
    await globalPrisma.users.updateMany({
      where: { user_id: userId },
      data: {
        secret_key: null,
        isAuth: "Inactive",
        withdrawal_pass_locktime: new Date(Date.now() + 24 * 60 * 60 * 1000), // lock for 24 hours
      },
    });

    return res.status(200).json({
      status: "1",
      message: "Successfully deleted 2fa authentication, your withdrawal is locked for 24 hours",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "0", message: (err as Error).message });
  }
};

/*----- 2FA Authentication Generate  -----*/
export const generate2FaKey = async (req: Request, res: Response) => {
  try {
    const { user_id: userId } = req.body.user;

    if (!userId) {
      return res.status(400).send({
        status: "3",
        message: "You are not authorized or user not present",
      });
    }

    // check user
    const user = await globalPrisma.users.findFirst({
      where: { user_id: userId },
    });

    // user not present
    if (!user) {
      // throw new Error('User not found');
      return res.status(400).send({
        status: "3",
        message: "User not found",
      });
    };

    let secret;

    if (user.secret_key === null) {
      const temp_secret = speakeasy.generateSecret({
        length: 20,
        name: `BitzUp: ${user.email}`,
      });

      secret = JSON.stringify(temp_secret);

      await globalPrisma.users.updateMany({
        where: { user_id: userId },
        data: { secret_key: secret },
      });
    } else {
      secret = user.secret_key;
    }

    res.status(200).json({
      status: "1",
      data: secret,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "0", message: (err as Error).message });
  }
};

export const purchaseZeroFeeSubscription = async (req: Request, res: Response) => {
  try {
    const { user_id: userId } = req.body.user;
    const { device_info, device_type } = req.body

    if (!device_type) {
      return res.status(400).send({
        status: "3",
        message: "device type required",
      });
    }
    if (!device_info) {
      return res.status(400).send({
        status: "3",
        message: "device nfo required",
      });
    }

    if (!userId) {
      return res.status(400).send({
        status: "3",
        message: "You are not authorized or user not present",
      });
    }

    const userData = await globalPrisma.users.findFirst({
      where: { user_id: userId },
      select: {
        created_at: true,
      },
    });

    //2.	Subscription can be taken with in 7 days of creating the account. 
    if (userData && userData.created_at) {
      const createdAt = new Date(userData.created_at);
      const currentDate = new Date();
      const diffTime = Math.abs(currentDate.getTime() - createdAt.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays > 7) {
        return res.status(200).send({
          status: "0",
          message: "You can only purchase subscription within 7 days of account creation.",
        });
      }
    }

    const subscriptionData = await globalPrisma.user_trading_subscriptions.count({
      where: {
        user_id: userId
      }
    })

    if (subscriptionData == 1) {
      return res.status(200).send({
        status: "0",
        message: "Already subscribed for zero fees.",
      });
    }

    // check user
    const user = await shardPrisma.balances.findUnique({
      where: {
        user_id_currency_id: {
          user_id: userId,
          currency_id: "USDT7B6D0D"
        }
      }
    });

    // user not present
    if (!user) {
      return res.status(200).send({
        status: "0",
        message: "Insufficient balance to purchase subscription.",
      });
    }
    console.log(user.current_balance)

    const userBalance = user.current_balance || 0;

    if (Number(userBalance) < 5) {
      return res.status(200).send({
        status: "0",
        message: "Insufficient balance to purchase subscription",
      });
    }

    await shardPrisma.balances.update({
      // user_id_currency_id
      where: {
        user_id_currency_id: {
          user_id: userId,
          currency_id: "USDT7B6D0D"
        }
      },
      data: {
        current_balance: { decrement: 5 }, // Deduct 5 from the current balance
        main_balance: { decrement: 5 }, // Deduct 5 from the main balance
      },
    })

    // update user subscription for 30 days in user_bonus or not row insert if not present
    const userBonus = await globalPrisma.user_bonus.findFirst({
      where: { user_id: userId },
    });

    if (!userBonus) {
      await globalPrisma.user_bonus.create({
        data: {
          user_id: userId,
          bonus_amount: 0,
          validity: 30, // 30 days
          valid_till: new Date(new Date().setDate(new Date().getDate() + 30)), // 30 days from now
          subscription_upto: new Date(new Date().setDate(new Date().getDate() + 30)),   // 30 days from now
        }
      });
    } else {
      // get number of days to add to valid_till
      const currentValidTill = new Date(userBonus.valid_till);
      const daysToAdd = 30; // 30 days for ZeroFee subscription
      const subscriptionUpto = new Date(new Date().setDate(new Date().getDate() + daysToAdd));
      const newValidTill = new Date(currentValidTill.setDate(currentValidTill.getDate() + daysToAdd));

      const currentDate = new Date();

      const timeDiff = currentValidTill > currentDate
        ? currentValidTill.getTime() - currentDate.getTime()
        : 0;

      const remainingDays = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

      // Final validity = existing remaining + 30
      const newValidity = remainingDays + daysToAdd;

      await globalPrisma.user_bonus.update({
        where: { user_id: userId },
        data: {
          validity: newValidity,                    // total days  
          valid_till: newValidTill,        // 30 days from now
          subscription_upto: subscriptionUpto, // 30 days from now
        },
      });
    }

    await globalPrisma.user_trading_subscriptions.create({
      data: {
        user_id: userId,
        amount: 5,
        currency_id: "USDT7B6D0D",
        type: "ZeroFee",
        valid_till: new Date(new Date().setDate(new Date().getDate() + 30)), // 30 days from now
      }
    })

    await shardPrisma.users_transactions.create({
      data: {
        user_id: userId,
        coin_id: 'USDT7B6D0D',
        amount: 5,
        opening: userBalance,
        closing: userBalance.minus(5),
        order_id: "0",
        type: "Dr",
        remarks: "Buy",
        description: `Zero trade fees subscription`,
      },
    })

    // activity log
    const ip_address = req.headers["x-real-ip"] as string || (req.headers["x-forwarded-for"] as string).split(",")[0];
    const result: IClientInfo | undefined = await getClientInfo(ip_address, req.body.device_type, JSON.stringify(req.body.device_info));
    await shardPrisma.activity_logs.create({
      data: {
        user_id: userId,
        ip_address: ip_address,
        activity_type: "Purchase Zero Fee Subscription",
        device_type: req.body.device_type,
        device_info: JSON.stringify(req.body.device_info),
        location: result?.location as string
      },
    });


    res.status(200).json({
      status: "1",
      message: "Subscription purchased successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "0", message: (err as Error).message });
  }
}

/*----- Change password -----*/
export const changePassword = async (req: Request, res: Response) => {
  try {
    const { old_password, new_password, confirm_new_password, otp, authenticator_code, device_type, device_info } = req.body;
    const user_id = req.body.user.user_id;

    if (!old_password || !new_password || !confirm_new_password || !device_type || !device_info) {
      return res.status(200).send({
        status: "0",
        message: "Please provide all field",
      });
    }

    // check password
    //passwrod regex Capital letter + small letter + number + special character
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
    if (!passwordRegex.test(old_password)) {
      return res.status(200).send({
        status: "0",
        message: "Invalid old password",
      });
    }

    if (!passwordRegex.test(new_password)) {
      return res.status(200).send({
        status: "0",
        message: "Password should be minimum 8 characters, at least one uppercase letter, one lowercase letter, one number and one special character",
      });
    }

    if (new_password !== confirm_new_password) {
      return res.status(200).send({
        status: "0",
        message: "New Password and Confirm New Password are not same"
      });
    }

    // check user
    const user = await globalPrisma.users.findFirst({
      where: { user_id: user_id },
    });

    // user not present
    if (!user) {
      // throw new Error('User not found');
      return res.status(400).send({
        status: "3",
        message: "User not found",
      });
    }

    const same_password = await checkPassword(old_password, user.password);

    if (!same_password) {
      return res.status(200).send({
        status: "0",
        message: "Please provide correct old password",
      });
    }

    const ip_address = req.headers["x-real-ip"] as string || (req.headers["x-forwarded-for"] as string).split(",")[0];
    // get client information
    const result: IClientInfo | undefined = await getClientInfo(ip_address, device_type, device_info);
    // check verified
    if (!otp) {
      await sendOTPVerificationEmail(user.email, result, user.user_id, user?.anti_phishing_code as string);

      return res.status(200).send({
        status: "1",
        message:
          "OTP has been sent to your email.",
        showAuth: user.isAuth === "Active" ? true : false,
        login: 'no'
      });
    }

    if (user.isAuth === "Active") {
      if (!authenticator_code) {
        // throw new Error('Please provide authenticator code');
        return res
          .status(200)
          .send({ status: "0", message: "Please provide authenticator code" });
      }

      const verified = speakeasy.totp.verify({
        secret: JSON.parse(user.secret_key || "").base32,
        encoding: "base32",
        token: authenticator_code,
        window: 1, // Number of 30-second intervals to check before and after the current time
      });

      if (!verified) {
        // throw new Error('Please provide correct authenticator code');
        return res.status(200).send({
          status: "0",
          message: "Please provide correct authenticator code",
        });
      }
    }
    // verify otp
    const verifyOTP = await verifyOtp(user.user_id, otp);
    // if not verified
    if (!verifyOTP?.verified) {
      return res.status(200).send({ status: "0", message: verifyOTP?.msg });
    }

    const hash = await bcrypt.hash(new_password, config.saltworkFactor);

    const token = await getToken(user.user_id);

    await globalPrisma.users.updateMany({
      where: { user_id: user.user_id },
      data: { password: hash, token: token, withdrawal_pass_locktime: new Date(Date.now() + 24 * 60 * 60 * 1000) },
    });


    // activity log
    await shardPrisma.activity_logs.create({
      data: {
        user_id: user.user_id,
        ip_address: ip_address,
        activity_type: "Change Password",
        device_type: device_type,
        device_info: device_info,
        location: result?.location as string
      },
    });

    res.status(200).json({
      status: "1",
      message: "password changed successfully, Your withdrawal is locked for 24 hours.",
      token: token
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "0", message: (err as Error).message });
  }
};

//change email - new email , old email otp , new email otp , authenticator code, device type, device info
export const changeEmail = async (req: Request, res: Response) => {
  try {
    const { step } = req.body;
    const user_id = req.body.user.user_id;

    if (!step) {
      return res.status(200).send({ status: "0", message: "Step is required" });
    }

    // Step 1: INITIATE EMAIL CHANGE
    if (step === 1) {
      const { new_email, device_type, device_info } = req.body;

      if (!new_email || !device_type || !device_info) {
        return res.status(200).send({
          status: "0",
          message: "Please provide all required fields",
        });
      }

      // Validate email format
      if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(new_email)) {
        return res.status(200).send({
          status: "0",
          message: "Please provide valid email address",
        });
      }

      // Block temp/disposable emails
      if (isBlockedEmail(new_email)) {
        return res.status(200).send({
          status: "0",
          message:
            "Sign-up using temporary or disposable email addresses is not allowed. Please use a valid email.",
        });
      }

      const existing = await globalPrisma.users.findFirst({ where: { email: new_email } });
      if (existing) {
        return res.status(200).send({
          status: "0",
          message: "This email is already in use. Please use a different email.",
        });
      }

      // Check user
      const user = await globalPrisma.users.findFirst({
        where: { user_id: user_id },
      });

      if (!user) {
        return res
          .status(400)
          .send({ status: "3", message: "User not found" });
      }

      // Check 2FA status
      if (user.isAuth !== "Active") {
        return res.status(200).send({
          status: "0",
          message: "Please activate 2FA before changing email",
        });
      }

      const clientInfo = await getClientInfo(
        req.headers["x-real-ip"] as string || (req.headers["x-forwarded-for"] as string)?.split(",")[0],
        device_type,
        device_info
      );

      // Send OTP to new email
      await sendOTPVerificationEmail(new_email, clientInfo, user.user_id, user?.anti_phishing_code as string);

      // Save new email temporarily in DB or cache (optional)
      await globalPrisma.temp_email_changes.upsert({
        where: {
          user_id_status: {
            user_id: user_id,
            status: "PENDING",
          },
        }, // Prisma composite unique
        update: { new_email },
        create: { user_id: user.user_id, old_email: user.email, new_email },
      });

      return res.status(200).send({
        status: "1",
        message:
          "OTP sent to your old and new email. Please verify both OTPs to complete email change.",
      });
    }

    // Step 2: VERIFY & CONFIRM EMAIL CHANGE
    if (step === 2) {
      const { password, new_email_otp, authenticator_code, device_type, device_info } = req.body;

      if (!new_email_otp || !authenticator_code || !password) {
        return res.status(200).send({
          status: "0",
          message: "Please provide email otp, password and authenticator code",
        });
      }

      const user = await globalPrisma.users.findFirst({
        where: { user_id },
      });

      if (!user) {
        return res
          .status(400)
          .send({ status: "3", message: "User not found" });
      }

      // Verify authenticator code
      const verified = speakeasy.totp.verify({
        secret: JSON.parse(user.secret_key || "").base32,
        encoding: "base32",
        token: authenticator_code,
        window: 1,
      });

      if (!verified) {
        return res.status(200).send({
          status: "0",
          message: "Invalid authenticator code",
        });
      }

      // Verify new email OTP
      const verifyNewEmailOtp = await verifyOtp(user.user_id, new_email_otp);
      if (!verifyNewEmailOtp?.verified) {
        return res
          .status(200)
          .send({ status: "0", message: verifyNewEmailOtp?.msg });
      }


      // Check password
      const same_password = await checkPassword(password, user.password);
      if (!same_password) {
        return res.status(200).send({
          status: "0",
          message: "Please provide correct password",
        });
      }


      // Fetch stored new email
      const tempEmail = await globalPrisma.temp_email_changes.findFirst({
        where: { user_id, status: "PENDING" },
      });

      if (!tempEmail) {
        return res
          .status(200)
          .send({ status: "0", message: "No email change request found" });
      }

      // Update user email
      await globalPrisma.users.update({
        where: { user_id },
        data: { email: tempEmail.new_email },
      });

      // Delete temp record
      await globalPrisma.temp_email_changes.delete({
        where: {
          user_id_status: {
            user_id: user_id,
            status: "PENDING",
          },
        },
      });

      // hold withdrawal for 24 hours
      await globalPrisma.users.update({
        where: { user_id: user.user_id },
        data: { withdrawal_pass_locktime: new Date(Date.now() + 24 * 60 * 60 * 1000) }, // lock for 24 hours
      });

      // Log activity
      const ip_address =
        (req.headers["x-real-ip"] as string) ||
        (req.headers["x-forwarded-for"] as string)?.split(",")[0];

      const result: IClientInfo | undefined = await getClientInfo(
        ip_address,
        device_type,
        device_info
      );

      await shardPrisma.activity_logs.create({
        data: {
          user_id,
          ip_address,
          activity_type: "Change Email",
          device_type,
          device_info,
          location: result?.location as string,
        },
      });

      return res.status(200).json({
        status: "1",
        message: "Email changed successfully",
      });
    }

    return res
      .status(200)
      .send({ status: "0", message: "Invalid step provided" });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ status: "0", message: (err as Error).message });
  }
};


/*----- Forgot password -----*/
export const forgotPass = async (req: Request, res: Response) => {
  try {
    const { email, device_type, device_info }: IUser = req.body;

    if (!email || !device_type || !device_info) {
      // throw new Error('Please provide all field');
      return res.status(400).send({
        status: "3",
        message: "Please provide all field",
      });
    }

    // Check Email
    if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
      // throw new Error('Please provide valid email address');
      return res.status(200).send({
        status: "0",
        message: "Please provide valid email address",
      });
    }

    // check user
    const user = await globalPrisma.users.findUnique({
      where: { email },
      select: {
        user_id: true,
        email: true,
        anti_phishing_code: true,
      }
    });

    // user not present
    if (!user) {
      // throw new Error('User not found');
      return res.status(200).send({
        status: "0",
        message: "User not found",
      });
    }

    const ip_address = req.headers['x-real-ip'] as string || req.headers['x-forwarded-for'] as string;

    const clientInfo = await getClientInfo(ip_address, device_type, device_info);
    // sending mail

    await sendOTPVerificationEmail(user.email, clientInfo, user.user_id, user?.anti_phishing_code as string);

    // activity logs
    await shardPrisma.activity_logs.create({
      data: {
        user_id: user.user_id,
        ip_address: ip_address ?? "",
        activity_type: "Forgot Password",
        device_type: device_type ?? "",
        device_info: device_info ?? "",
        location: clientInfo?.location ?? ""
      }
    });

    return res.status(200).json({
      status: "1",
      message: "otp sent successfully",
    })

  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "0", message: (err as Error).message });
  }
};

export const VerifyForgetPassword = async (req: Request, res: Response) => {
  try {
    const { new_password, confirm_new_password, otp, email, device_type, device_info } = req.body;
    if (!new_password || !confirm_new_password || !otp || !email || !device_type || !device_info) {
      return res.status(200).send({
        status: "0",
        message: "Please provide all field",
      });
    }
    // check password
    if (new_password.length < 8) {
      return res.status(200).send({
        status: "0",
        message: "Old Password is too short! password must be of 8 length",
      });
    }
    if (otp.length !== 6) {
      return res.status(200).send({
        status: "0",
        message: "OTP is too short! OTP must be 6 char long",
      });
    }

    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
    if (!passwordRegex.test(new_password)) {
      return res.status(200).send({
        status: "0",
        message: "Password should be minimum 8 characters, at least one uppercase letter, one lowercase letter, one number and one special character",
      });
    }

    if (new_password !== confirm_new_password) {
      return res.status(200).send({
        status: "0",
        message: "New Password and Confirm New Password are not same"
      });
    }

    // check user
    const user = await globalPrisma.users.findFirst({
      where: { email: email }
    });


    // user not present
    if (!user) {
      // throw new Error('User not found');
      return res.status(400).send({
        status: "3",
        message: "User not found",
      });
    }

    const otpVerified = await verifyOtp(user.user_id, otp);

    if (!otpVerified?.verified) {
      return res.status(200).send({
        status: "0",
        message: otpVerified?.msg,
      });
    }
    if (otpVerified?.verified) {
      // Password hashed
      const hash = await bcrypt.hash(new_password, config.saltworkFactor);

      await globalPrisma.users.updateMany({
        where: { user_id: user.user_id },
        data: { password: hash, token: null },
      });

      const ip_address = req.headers['x-real-ip'] as string || req.headers['x-forwarded-for'] as string;
      const location: string = await getIplocation(ip_address);
      await shardPrisma.activity_logs.create({
        data: {
          user_id: user.user_id,
          ip_address: ip_address,
          activity_type: "Change Password",
          device_type: device_type,
          device_info: device_info,
          location: location
        },
      });

      res.status(200).json({
        status: "1",
        message: "password changed successfully",
      });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "0", message: (err as Error).message });
  }
};


/*----- Get Country List  -----*/
export const getAllCountries = async (_req: Request, res: Response) => {
  try {
    const countries = await globalPrisma.countries.findMany({
      select: {
        name: true,
        phonecode: true,
        flag: true,
      },
      orderBy: {
        phonecode: 'asc',
      },
    });
    const countriesWithFlag = countries.map(country => ({
      name: country.name,
      phonecode: country.phonecode,
      flag: `${config.FLAG_URL}${country.flag}`,
    }));
    res.status(200).json({
      status: "1",
      message: "success",
      data: countriesWithFlag,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "0", message: (err as Error).message });
  }
};

export const helpDeskTicket = async (req: Request, res: Response) => {
  const { firstname, email, phone, subject, message } = req.body;


  if (!firstname || !email || !phone || !subject || !message) {
    return res.status(400).send({ success: false, message: 'Please provide all fields' })
  }

  const description = `Name: ${firstname}\nPhone: ${phone}\nMessage:\n${message}`;

  try {
    const response = await axios.post('https://bitzup.freshdesk.com/api/v2/tickets', {
      description: description,
      subject: subject || 'Support Needed',
      email: email,
      priority: 1,
      status: 2
    }, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${process.env.FRESHDESK_API_KEY}`
      }
    });

    res.status(200).json({ success: true, ticket: response.data });
  } catch (err: any) {
    console.error('Freshdesk Error:', err.response?.data || err.message);
    res.status(500).json({ success: false, error: err.response?.data || err.message });
  }
};

export const getUserBonusDetails = async (req: Request, res: Response) => {
  const { user_id: userId } = req.body.user;

  const userBonus: any = await globalPrisma.user_bonus.findFirst({
    select: {
      bonus_amount: true,
      valid_till: true,
      subscription_upto: true
    },
    where: {
      user_id: userId
    }
  })

  if (!userBonus) {
    return res.status(200).send({ status: "0", message: "User data not found" });
  }

  const bonusHistory = await globalPrisma.user_bonus_history.findMany({
    select: {
      amount: true,
      type: true,
      description: true,
      timestamp: true
    },
    where: {
      user_id: userId
    }
  })

  const data = {
    bonus_amount: userBonus?.bonus_amount,
    valid_till: userBonus?.valid_till,
    subscription_till: userBonus?.subscription_upto,
    bonusHistory: bonusHistory
  }

  return res.status(200).send({
    status: "1",
    message: "success",
    data: data,
  })
}

export const getUserSubs = async (req: Request, res: Response) => {
  const { user_id: userId } = req.body.user

  const userSubsData = await globalPrisma.user_trading_subscriptions.findFirst({
    where: {
      user_id: userId
    }
  })
  if (!userSubsData) {
    return res.status(200).send({ status: "1", data: { subscribe: false } });
  }
  const valid_till = userSubsData?.valid_till

  return res.status(200).send({ status: "1", data: { subscribe: true, valid_till: valid_till } });

}


export const getHypervergeCredentials = async (req: Request, res: Response) => {
  try {
    const { user_id: userId } = req.body.user;

    if (!userId) {
      return res.status(400).send({ status: "3", message: "User not found" });
    }


    const API_ID: string = process.env.HYPERVERGE_API_ID || '';
    const API_KEY: string = process.env.HYPERVERGE_API_KEY || '';

    const encryptedApiID = CryptoJS.AES.encrypt(API_ID, config.encryptionKey).toString();
    const encryptedApiKey = CryptoJS.AES.encrypt(API_KEY, config.encryptionKey).toString();

    const userKyc = await globalPrisma.user_kyc.findFirst({
      where: { user_id: userId }
    });

    if (userKyc && (userKyc.status === 'auto_approved')) {
      console.log("KYC already auto approved");
      return res.status(200).send({ status: "0", message: "KYC Completed." });
    }

    if (userKyc && (userKyc.status === 'kyc_in_progress')) {
      console.log("KYC already in progress");
      const hypervergeCredentials = {
        api_id: encryptedApiID,
        api_key: encryptedApiKey,
        transaction_id: userKyc.transaction_id,
      }
      return res.status(200).send({ status: "1", data: hypervergeCredentials });
    }


    const transactionID = await generateUniqueId('kyc_', 15);

    
 await globalPrisma.user_kyc.upsert({
  where: { user_id: userId }, // requires `user_id` to be @unique in schema
  update: {
    transaction_id: transactionID,
    status: 'kyc_in_progress',
    updated_at: new Date()
  },
  create: {
    user_id: userId,
    transaction_id: transactionID,
    status: 'kyc_in_progress',
    created_at: new Date(),
    updated_at: new Date()
  }
});

    const hypervergeCredentials = {
      api_id: encryptedApiID,
      api_key: encryptedApiKey,
      transaction_id: transactionID,
    }

    res.status(200).send({ status: "1", data: hypervergeCredentials });
  } catch (err) {
    console.log(err);
    res.status(500).json({ status: "0", message: (err as Error).message });
  }
}


const s3 = new AWS.S3({
  endpoint: new AWS.Endpoint(config.s3endpoint),
  accessKeyId: config.s3accessKeyId,   // your key
  secretAccessKey: config.s3secretAccessKey, // your secret
});


const uploadToS3 = async (fileUrl: string, bucketName: string) => {
  try {


    const response = await axios.get(fileUrl, { responseType: "arraybuffer" });

    // Get MIME type from response header
    const contentType = response.headers["content-type"] || "application/octet-stream";
    console.log("Content Type:", contentType);
    // // Guess extension from MIME type
    const extension = mime.extension(contentType) || "jpeg";

    const key = `docs/${Date.now()}.${extension}`;

    await s3
      .putObject({
        Bucket: bucketName,
        Key: key,
        Body: response.data,
        ContentType: contentType,
        ACL: "private", // keep private for security
      })
      .promise();

    // Return object key or full URL depending on your need
    return key
  } catch (err) {
    console.error("❌ S3 Upload Error:", err);
    throw err;
  }
};





export const hypervergeWebhook = async (req: Request, res: Response) => {
  try {
    const { transactionId } = req.body;

    const userKyc = await globalPrisma.user_kyc.findFirst({
      where: { transaction_id: transactionId }
    });

    if (!userKyc) {
      return res.status(400).send({ status: "0", message: "KYC record not found" });
    }
    // 1. Call Hyperverge output API
    const response = await axios.post(
      "https://ind.idv.hyperverge.co/v1/output",
      { transactionId },
      {
        headers: {
          appid: process.env.HYPERVERGE_APP_ID || "ykzi53",
          appkey: process.env.HYPERVERGE_APP_KEY || "bzqisn2v4qe2mjnh9qxk",
          "Content-Type": "application/json",
        },
      }
    );

    const apiResponse = response.data;
    console.log("Hyperverge API Response:", apiResponse);
    const { result } = apiResponse;
    const userDetails = result.userDetails || {};

    // 2. Upload images to your S3
    let selfieUrl = null, frontUrl = null, backUrl = null;

    if (userDetails["SelfieImg(S3url)"]) {
      selfieUrl = await uploadToS3(
        userDetails["SelfieImg(S3url)"],
        `bitzupkycdocs`
      );
    }

    if (userDetails["FrontImg(S3url)"]) {
      frontUrl = await uploadToS3(
        userDetails["FrontImg(S3url)"],
        `bitzupkycdocs`
      );
    }

    if (userDetails["BackImg(S3url)"]) {
      backUrl = await uploadToS3(
        userDetails["BackImg(S3url)"],
        `bitzupkycdocs`
      );
    }


    // 2. Insert into DB
    if (userKyc.status != "auto_approved") {
      await globalPrisma.user_kyc.update({
        data: {
          status: result.status,
          document_type: result.userDetails?.Document_ID || null,
          document_number: result.userDetails?.IdNumber || null,
          full_name: result.userDetails?.FullName || null,
          dob: result.userDetails?.DOB
            ? new Date(
              result.userDetails.DOB.split("-").reverse().join("-")
            )
            : null,
          gender: result.userDetails?.Gender || null,
          country: result.userDetails?.Country || null,
          city: result.userDetails?.City || null,
          selfie_url: selfieUrl || null,
          front_img_url: frontUrl || null,
          back_img_url: backUrl || null,
          selfie_action: result.userDetails?.SelfieAction || "fail",
          id_front_action: result.userDetails?.IdFront_Action || "fail",
          id_back_action: result.userDetails?.IdBack_Action || "fail",
          face_match_action: result.userDetails?.FaceMatch_Action || "fail",
          aml_action: result.userDetails?.AML_Action || "fail",
          flags: result.flags ? JSON.stringify(result.flags) : "[]",
          failure_reason: result.failureReason
            ? JSON.stringify(result.failureReason)
            : null,
          raw_response: JSON.stringify(apiResponse),
        }, where: {
          user_id: userKyc.user_id
        }
      });
    }

    res
      .status(200)
      .send({ status: "1", message: "KYC status saved successfully" });
  } catch (err) {
    console.error("Webhook error: ", err);
    res
      .status(500)
      .json({ status: "0", message: (err as Error).message });
  }
};

