
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime
} = require('./runtime/index-browser.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.19.1
 * Query Engine version: 173f8d54f8d52e692c7e27e72a88314ec7aeff60
 */
Prisma.prismaVersion = {
  client: "5.19.1",
  engine: "173f8d54f8d52e692c7e27e72a88314ec7aeff60"
}

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.NotFoundError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`NotFoundError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}

/**
 * Enums
 */

exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.AdminsScalarFieldEnum = {
  id: 'id',
  email: 'email',
  username: 'username',
  password: 'password',
  secretKey: 'secretKey',
  last_login: 'last_login',
  ip_address: 'ip_address'
};

exports.Prisma.ChainsScalarFieldEnum = {
  id: 'id',
  chain_id: 'chain_id',
  chain_name: 'chain_name',
  deposit_chain_name: 'deposit_chain_name',
  evm_compatible: 'evm_compatible',
  withdrawal_status: 'withdrawal_status',
  deposit_status: 'deposit_status',
  explorer_url: 'explorer_url',
  status: 'status',
  min_with: 'min_with',
  min_dep: 'min_dep',
  netw_fee: 'netw_fee'
};

exports.Prisma.Ci_sessionScalarFieldEnum = {
  id: 'id',
  ip_address: 'ip_address',
  timestamp: 'timestamp',
  data: 'data'
};

exports.Prisma.CountriesScalarFieldEnum = {
  id: 'id',
  name: 'name',
  phonecode: 'phonecode',
  flag: 'flag',
  timezone_utc: 'timezone_utc'
};

exports.Prisma.Crypto_pairScalarFieldEnum = {
  id: 'id',
  base_asset_id: 'base_asset_id',
  quote_asset_id: 'quote_asset_id',
  pair_symbol: 'pair_symbol',
  current_price: 'current_price',
  volume: 'volume',
  min_base_qty: 'min_base_qty',
  max_base_qty: 'max_base_qty',
  min_quote_qty: 'min_quote_qty',
  max_quote_qty: 'max_quote_qty',
  trade_fee: 'trade_fee',
  chart_id: 'chart_id',
  icon: 'icon',
  trade_status: 'trade_status',
  pro_trade: 'pro_trade',
  change_in_price: 'change_in_price',
  quantity_decimal: 'quantity_decimal',
  price_decimal: 'price_decimal',
  api_id: 'api_id',
  popular: 'popular',
  status: 'status',
  created_at: 'created_at',
  updated_at: 'updated_at'
};

exports.Prisma.CurrenciesScalarFieldEnum = {
  id: 'id',
  currency_id: 'currency_id',
  coin: 'coin',
  decimal: 'decimal',
  coin_decimal: 'coin_decimal',
  qty_decimal: 'qty_decimal',
  price_decimal: 'price_decimal',
  symbol: 'symbol',
  icon: 'icon',
  chart_id: 'chart_id',
  status: 'status',
  pro_api_id: 'pro_api_id',
  trade_status: 'trade_status',
  limit_order: 'limit_order',
  pro_trade: 'pro_trade',
  usdtprice: 'usdtprice',
  change_in_price: 'change_in_price',
  chain: 'chain',
  column_name: 'column_name',
  table_column: 'table_column',
  coin_name: 'coin_name',
  popular: 'popular',
  hot: 'hot',
  withdrawl_fees: 'withdrawl_fees',
  withdraw: 'withdraw',
  deposit: 'deposit',
  ext_withdraw: 'ext_withdraw',
  bnbchain: 'bnbchain'
};

exports.Prisma.Currency_networkScalarFieldEnum = {
  id: 'id',
  currency_id: 'currency_id',
  network_id: 'network_id',
  contract_address: 'contract_address',
  address: 'address',
  status: 'status'
};

exports.Prisma.FavoritecurrencyScalarFieldEnum = {
  id: 'id',
  pair_id: 'pair_id',
  user_id: 'user_id'
};

exports.Prisma.Login_historiesScalarFieldEnum = {
  id: 'id',
  user_id: 'user_id',
  ip_address: 'ip_address',
  login_time: 'login_time',
  browser: 'browser',
  version: 'version',
  platform: 'platform',
  agent: 'agent',
  application: 'application',
  member_type: 'member_type',
  lat: 'lat',
  longt: 'longt'
};

exports.Prisma.Matched_ordersScalarFieldEnum = {
  id: 'id',
  order_id: 'order_id',
  user_id: 'user_id',
  pair_id: 'pair_id',
  price: 'price',
  quantity: 'quantity',
  executed_quantity: 'executed_quantity',
  uid: 'uid',
  timestamp: 'timestamp',
  side: 'side',
  updated_at: 'updated_at'
};

exports.Prisma.OtpScalarFieldEnum = {
  id: 'id',
  user_id: 'user_id',
  otp: 'otp',
  createdAt: 'createdAt',
  expiresAt: 'expiresAt'
};

exports.Prisma.Staking_coinsScalarFieldEnum = {
  id: 'id',
  currency_id: 'currency_id',
  annual_rate: 'annual_rate',
  min_amount: 'min_amount',
  max_amount: 'max_amount',
  duration: 'duration',
  status: 'status',
  timestamp: 'timestamp'
};

exports.Prisma.Staking_rewardsScalarFieldEnum = {
  id: 'id',
  user_id: 'user_id',
  currency_id: 'currency_id',
  amount: 'amount',
  earnings: 'earnings',
  total_amount: 'total_amount',
  duration: 'duration',
  days_left: 'days_left',
  staking_timeout: 'staking_timeout',
  status: 'status',
  timestamp: 'timestamp',
  update_timestamp: 'update_timestamp'
};

exports.Prisma.Support_dataScalarFieldEnum = {
  id: 'id',
  topic: 'topic',
  question: 'question',
  url: 'url'
};

exports.Prisma.Temp_email_changesScalarFieldEnum = {
  id: 'id',
  user_id: 'user_id',
  old_email: 'old_email',
  new_email: 'new_email',
  status: 'status',
  created_at: 'created_at',
  updated_at: 'updated_at'
};

exports.Prisma.User_actionsScalarFieldEnum = {
  id: 'id',
  admin_id: 'admin_id',
  user_id: 'user_id',
  reason: 'reason',
  type: 'type',
  date_time: 'date_time'
};

exports.Prisma.User_bonusScalarFieldEnum = {
  id: 'id',
  user_id: 'user_id',
  bonus_amount: 'bonus_amount',
  validity: 'validity',
  valid_till: 'valid_till',
  subscription_upto: 'subscription_upto',
  status: 'status',
  created_at: 'created_at',
  updated_at: 'updated_at'
};

exports.Prisma.User_bonus_historyScalarFieldEnum = {
  id: 'id',
  user_id: 'user_id',
  amount: 'amount',
  type: 'type',
  description: 'description',
  timestamp: 'timestamp'
};

exports.Prisma.User_kycScalarFieldEnum = {
  id: 'id',
  user_id: 'user_id',
  transaction_id: 'transaction_id',
  status: 'status',
  document_type: 'document_type',
  document_number: 'document_number',
  full_name: 'full_name',
  dob: 'dob',
  gender: 'gender',
  country: 'country',
  city: 'city',
  selfie_url: 'selfie_url',
  front_img_url: 'front_img_url',
  back_img_url: 'back_img_url',
  selfie_action: 'selfie_action',
  id_front_action: 'id_front_action',
  id_back_action: 'id_back_action',
  face_match_action: 'face_match_action',
  aml_action: 'aml_action',
  flags: 'flags',
  failure_reason: 'failure_reason',
  raw_response: 'raw_response',
  created_at: 'created_at',
  updated_at: 'updated_at'
};

exports.Prisma.User_referralsScalarFieldEnum = {
  id: 'id',
  referred_user_id: 'referred_user_id',
  referral_user_id: 'referral_user_id',
  timestamp: 'timestamp'
};

exports.Prisma.User_trade_volumeScalarFieldEnum = {
  id: 'id',
  user_id: 'user_id',
  timestamp: 'timestamp',
  volume: 'volume'
};

exports.Prisma.User_trading_subscriptionsScalarFieldEnum = {
  id: 'id',
  user_id: 'user_id',
  amount: 'amount',
  type: 'type',
  currency_id: 'currency_id',
  valid_till: 'valid_till',
  created_at: 'created_at'
};

exports.Prisma.UsersScalarFieldEnum = {
  id: 'id',
  user_id: 'user_id',
  uid: 'uid',
  name: 'name',
  email: 'email',
  phone: 'phone',
  country: 'country',
  password: 'password',
  estimate_holdings_usd: 'estimate_holdings_usd',
  withdrawal_password: 'withdrawal_password',
  withdrawal_pass_locktime: 'withdrawal_pass_locktime',
  token: 'token',
  token_string: 'token_string',
  login_count: 'login_count',
  otp_count: 'otp_count',
  lockout_time: 'lockout_time',
  referral_url: 'referral_url',
  kyc_level: 'kyc_level',
  vip_level: 'vip_level',
  anti_phishing_code: 'anti_phishing_code',
  status: 'status',
  fcm_token: 'fcm_token',
  secret_key: 'secret_key',
  isAuth: 'isAuth',
  device_id: 'device_id',
  created_at: 'created_at'
};

exports.Prisma.Vip_levelsScalarFieldEnum = {
  id: 'id',
  vip_level: 'vip_level',
  asset_volume_min: 'asset_volume_min',
  asset_volume_max: 'asset_volume_max',
  asset_holding_min: 'asset_holding_min',
  asset_holding_max: 'asset_holding_max',
  maker_fee: 'maker_fee',
  taker_fee: 'taker_fee'
};

exports.Prisma.Withdrawal_limitScalarFieldEnum = {
  id: 'id',
  currency_id: 'currency_id',
  withdraw_Limit_L0: 'withdraw_Limit_L0',
  withdraw_Limit_L1: 'withdraw_Limit_L1',
  withdraw_Limit_L2: 'withdraw_Limit_L2',
  withdraw_Limit_L3: 'withdraw_Limit_L3',
  created_at: 'created_at'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.NullableJsonNullValueInput = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};

exports.Prisma.JsonNullValueFilter = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull,
  AnyNull: Prisma.AnyNull
};


exports.Prisma.ModelName = {
  admins: 'admins',
  chains: 'chains',
  ci_session: 'ci_session',
  countries: 'countries',
  crypto_pair: 'crypto_pair',
  currencies: 'currencies',
  currency_network: 'currency_network',
  favoritecurrency: 'favoritecurrency',
  login_histories: 'login_histories',
  matched_orders: 'matched_orders',
  otp: 'otp',
  staking_coins: 'staking_coins',
  staking_rewards: 'staking_rewards',
  support_data: 'support_data',
  temp_email_changes: 'temp_email_changes',
  user_actions: 'user_actions',
  user_bonus: 'user_bonus',
  user_bonus_history: 'user_bonus_history',
  user_kyc: 'user_kyc',
  user_referrals: 'user_referrals',
  user_trade_volume: 'user_trade_volume',
  user_trading_subscriptions: 'user_trading_subscriptions',
  users: 'users',
  vip_levels: 'vip_levels',
  withdrawal_limit: 'withdrawal_limit'
};

/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }
        
        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)
