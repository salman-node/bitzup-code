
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

exports.Prisma.Activity_logsScalarFieldEnum = {
  id: 'id',
  user_id: 'user_id',
  ip_address: 'ip_address',
  activity_type: 'activity_type',
  device_type: 'device_type',
  device_info: 'device_info',
  location: 'location',
  timestamp: 'timestamp'
};

exports.Prisma.BalancesScalarFieldEnum = {
  id: 'id',
  user_id: 'user_id',
  currency_id: 'currency_id',
  main_balance: 'main_balance',
  locked_balance: 'locked_balance',
  current_balance: 'current_balance',
  updated_at: 'updated_at',
  created_at: 'created_at'
};

exports.Prisma.Buy_sell_order_responseScalarFieldEnum = {
  id: 'id',
  order_id: 'order_id',
  api_order_id: 'api_order_id',
  response: 'response'
};

exports.Prisma.Buy_sell_pro_in_orderScalarFieldEnum = {
  id: 'id',
  user_id: 'user_id',
  pair_id: 'pair_id',
  type: 'type',
  base_quantity: 'base_quantity',
  quote_quantity: 'quote_quantity',
  executed_base_quantity: 'executed_base_quantity',
  executed_quote_quantity: 'executed_quote_quantity',
  order_price: 'order_price',
  executed_base_after_fees: 'executed_base_after_fees',
  executed_quote_after_fees: 'executed_quote_after_fees',
  order_id: 'order_id',
  api_order_id: 'api_order_id',
  order_type: 'order_type',
  status: 'status',
  trade_id: 'trade_id',
  api_id: 'api_id',
  date_time: 'date_time',
  buy_sell_fees: 'buy_sell_fees',
  stop_limit_price: 'stop_limit_price',
  api: 'api',
  device: 'device'
};

exports.Prisma.Buy_sell_pro_limit_openScalarFieldEnum = {
  id: 'id',
  user_id: 'user_id',
  pair_id: 'pair_id',
  type: 'type',
  base_quantity: 'base_quantity',
  quote_quantity: 'quote_quantity',
  order_price: 'order_price',
  executed_base_quantity: 'executed_base_quantity',
  executed_quote_quantity: 'executed_quote_quantity',
  stop_limit_price: 'stop_limit_price',
  oco_stop_limit_price: 'oco_stop_limit_price',
  final_amount: 'final_amount',
  order_id: 'order_id',
  api_order_id: 'api_order_id',
  order_type: 'order_type',
  buy_sell_fees: 'buy_sell_fees',
  fee_currency: 'fee_currency',
  status: 'status',
  api_id: 'api_id',
  response: 'response',
  trade_id: 'trade_id',
  account_id: 'account_id',
  date_time: 'date_time',
  cancelled_date_time: 'cancelled_date_time',
  response_time: 'response_time',
  profit: 'profit',
  api: 'api',
  device: 'device',
  created_at: 'created_at',
  updated_at: 'updated_at'
};

exports.Prisma.Deposit_historyScalarFieldEnum = {
  id: 'id',
  date: 'date',
  user_id: 'user_id',
  coin_id: 'coin_id',
  chain_id: 'chain_id',
  memo: 'memo',
  address: 'address',
  amount: 'amount',
  final_amount: 'final_amount',
  transaction_id: 'transaction_id',
  status: 'status'
};

exports.Prisma.Trade_feeScalarFieldEnum = {
  id: 'id',
  order_id: 'order_id',
  user_id: 'user_id',
  pair_id: 'pair_id',
  currency_id: 'currency_id',
  amount: 'amount',
  fee: 'fee',
  created_at: 'created_at'
};

exports.Prisma.User_walletScalarFieldEnum = {
  id: 'id',
  user_id: 'user_id',
  chain_id: 'chain_id',
  evm_compatible: 'evm_compatible',
  memo: 'memo',
  address: 'address'
};

exports.Prisma.Users_transactionsScalarFieldEnum = {
  id: 'id',
  user_id: 'user_id',
  coin_id: 'coin_id',
  amount: 'amount',
  opening: 'opening',
  closing: 'closing',
  order_id: 'order_id',
  type: 'type',
  remarks: 'remarks',
  description: 'description',
  date_time: 'date_time'
};

exports.Prisma.Withdrawl_historyScalarFieldEnum = {
  id: 'id',
  date: 'date',
  user_id: 'user_id',
  coin_id: 'coin_id',
  chain_id: 'chain_id',
  memo: 'memo',
  address: 'address',
  destination_tag: 'destination_tag',
  amount: 'amount',
  fiat_amount: 'fiat_amount',
  fees: 'fees',
  final_amount: 'final_amount',
  transaction_id: 'transaction_id',
  status: 'status',
  created_at: 'created_at'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};
exports.order_side = exports.$Enums.order_side = {
  BUY: 'BUY',
  SELL: 'SELL'
};

exports.order_type_enum = exports.$Enums.order_type_enum = {
  LIMIT: 'LIMIT',
  MARKET: 'MARKET',
  STOP_LOSS_LIMIT: 'STOP_LOSS_LIMIT',
  TAKE_PROFIT_LIMIT: 'TAKE_PROFIT_LIMIT',
  OCO: 'OCO',
  STOP_LIMIT: 'STOP_LIMIT'
};

exports.deposit_status = exports.$Enums.deposit_status = {
  SUCCESS: 'SUCCESS',
  PENDING: 'PENDING',
  CANCELLED: 'CANCELLED'
};

exports.evm_enum = exports.$Enums.evm_enum = {
  ONE: 'ONE',
  ZERO: 'ZERO'
};

exports.transaction_type = exports.$Enums.transaction_type = {
  Cr: 'Cr',
  Dr: 'Dr'
};

exports.remarks_enum = exports.$Enums.remarks_enum = {
  Deposit: 'Deposit',
  Withdraw: 'Withdraw',
  Buy: 'Buy',
  Sell: 'Sell',
  Refer: 'Refer',
  Reward: 'Reward',
  Hypto: 'Hypto',
  Mobikwik: 'Mobikwik',
  Decentro: 'Decentro',
  Migrate: 'Migrate',
  Ippopay: 'Ippopay',
  Order_cancel: 'Order_cancel',
  Stake: 'Stake'
};

exports.Prisma.ModelName = {
  activity_logs: 'activity_logs',
  balances: 'balances',
  buy_sell_order_response: 'buy_sell_order_response',
  buy_sell_pro_in_order: 'buy_sell_pro_in_order',
  buy_sell_pro_limit_open: 'buy_sell_pro_limit_open',
  deposit_history: 'deposit_history',
  trade_fee: 'trade_fee',
  user_wallet: 'user_wallet',
  users_transactions: 'users_transactions',
  withdrawl_history: 'withdrawl_history'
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
