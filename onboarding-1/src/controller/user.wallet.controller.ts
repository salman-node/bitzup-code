//remove all teh variables which are not used

import { Request, Response } from "express";
import dotenv from "dotenv";
import { shardPrisma } from "../config/prisma.client";
// const prisma = new PrismaClient();
dotenv.config();


export const getSymbolFunds = async (req: Request, res: Response) => {
  const { user_id: user_id } = req.body.user;
  const { currency_id } = req.body;
  try {
    if (!user_id) {
      return res.status(400).send({
        status: "3",
        message: "You are not authorized or user not present",
      });
    };
    if(!currency_id){
      return res.status(400).send({
        status: "3",
        message: "provide currency id",
      });
    };

    //query to get user main_balance and locked_balance from balances tables using user_id and  currency_id
  const currencyData = await shardPrisma.balances.findFirst({
    select: {
      main_balance: true,
      locked_balance: true
    },
    where: {
      user_id: user_id,
      currency_id: currency_id
    }
  });

    const data = {
      available: currencyData?.main_balance ?? 0.0,
      unavailable: currencyData?.locked_balance ?? 0.0
    };

    return res.status(200).json({
      status:'1',
      data: [
        data
      ]
    });
  } catch (error) {
    console.error("Error fetching data:", (error as Error).message);
    res.status(500).send({
      status: "0",
      message: "Unable to fetch data from Binance API",
    });
  }
};
