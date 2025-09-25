
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model activity_logs
 * 
 */
export type activity_logs = $Result.DefaultSelection<Prisma.$activity_logsPayload>
/**
 * Model balances
 * 
 */
export type balances = $Result.DefaultSelection<Prisma.$balancesPayload>
/**
 * Model buy_sell_order_response
 * 
 */
export type buy_sell_order_response = $Result.DefaultSelection<Prisma.$buy_sell_order_responsePayload>
/**
 * Model buy_sell_pro_in_order
 * 
 */
export type buy_sell_pro_in_order = $Result.DefaultSelection<Prisma.$buy_sell_pro_in_orderPayload>
/**
 * Model buy_sell_pro_limit_open
 * 
 */
export type buy_sell_pro_limit_open = $Result.DefaultSelection<Prisma.$buy_sell_pro_limit_openPayload>
/**
 * Model deposit_history
 * 
 */
export type deposit_history = $Result.DefaultSelection<Prisma.$deposit_historyPayload>
/**
 * Model trade_fee
 * 
 */
export type trade_fee = $Result.DefaultSelection<Prisma.$trade_feePayload>
/**
 * Model user_wallet
 * 
 */
export type user_wallet = $Result.DefaultSelection<Prisma.$user_walletPayload>
/**
 * Model users_transactions
 * 
 */
export type users_transactions = $Result.DefaultSelection<Prisma.$users_transactionsPayload>
/**
 * Model withdrawl_history
 * 
 */
export type withdrawl_history = $Result.DefaultSelection<Prisma.$withdrawl_historyPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const deposit_status: {
  SUCCESS: 'SUCCESS',
  PENDING: 'PENDING',
  CANCELLED: 'CANCELLED'
};

export type deposit_status = (typeof deposit_status)[keyof typeof deposit_status]


export const evm_enum: {
  ONE: 'ONE',
  ZERO: 'ZERO'
};

export type evm_enum = (typeof evm_enum)[keyof typeof evm_enum]


export const order_side: {
  BUY: 'BUY',
  SELL: 'SELL'
};

export type order_side = (typeof order_side)[keyof typeof order_side]


export const order_type_enum: {
  LIMIT: 'LIMIT',
  MARKET: 'MARKET',
  STOP_LOSS_LIMIT: 'STOP_LOSS_LIMIT',
  TAKE_PROFIT_LIMIT: 'TAKE_PROFIT_LIMIT',
  OCO: 'OCO',
  STOP_LIMIT: 'STOP_LIMIT'
};

export type order_type_enum = (typeof order_type_enum)[keyof typeof order_type_enum]


export const remarks_enum: {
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

export type remarks_enum = (typeof remarks_enum)[keyof typeof remarks_enum]


export const transaction_type: {
  Cr: 'Cr',
  Dr: 'Dr'
};

export type transaction_type = (typeof transaction_type)[keyof typeof transaction_type]

}

export type deposit_status = $Enums.deposit_status

export const deposit_status: typeof $Enums.deposit_status

export type evm_enum = $Enums.evm_enum

export const evm_enum: typeof $Enums.evm_enum

export type order_side = $Enums.order_side

export const order_side: typeof $Enums.order_side

export type order_type_enum = $Enums.order_type_enum

export const order_type_enum: typeof $Enums.order_type_enum

export type remarks_enum = $Enums.remarks_enum

export const remarks_enum: typeof $Enums.remarks_enum

export type transaction_type = $Enums.transaction_type

export const transaction_type: typeof $Enums.transaction_type

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Activity_logs
 * const activity_logs = await prisma.activity_logs.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Activity_logs
   * const activity_logs = await prisma.activity_logs.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.activity_logs`: Exposes CRUD operations for the **activity_logs** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Activity_logs
    * const activity_logs = await prisma.activity_logs.findMany()
    * ```
    */
  get activity_logs(): Prisma.activity_logsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.balances`: Exposes CRUD operations for the **balances** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Balances
    * const balances = await prisma.balances.findMany()
    * ```
    */
  get balances(): Prisma.balancesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.buy_sell_order_response`: Exposes CRUD operations for the **buy_sell_order_response** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Buy_sell_order_responses
    * const buy_sell_order_responses = await prisma.buy_sell_order_response.findMany()
    * ```
    */
  get buy_sell_order_response(): Prisma.buy_sell_order_responseDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.buy_sell_pro_in_order`: Exposes CRUD operations for the **buy_sell_pro_in_order** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Buy_sell_pro_in_orders
    * const buy_sell_pro_in_orders = await prisma.buy_sell_pro_in_order.findMany()
    * ```
    */
  get buy_sell_pro_in_order(): Prisma.buy_sell_pro_in_orderDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.buy_sell_pro_limit_open`: Exposes CRUD operations for the **buy_sell_pro_limit_open** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Buy_sell_pro_limit_opens
    * const buy_sell_pro_limit_opens = await prisma.buy_sell_pro_limit_open.findMany()
    * ```
    */
  get buy_sell_pro_limit_open(): Prisma.buy_sell_pro_limit_openDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.deposit_history`: Exposes CRUD operations for the **deposit_history** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Deposit_histories
    * const deposit_histories = await prisma.deposit_history.findMany()
    * ```
    */
  get deposit_history(): Prisma.deposit_historyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.trade_fee`: Exposes CRUD operations for the **trade_fee** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Trade_fees
    * const trade_fees = await prisma.trade_fee.findMany()
    * ```
    */
  get trade_fee(): Prisma.trade_feeDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user_wallet`: Exposes CRUD operations for the **user_wallet** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more User_wallets
    * const user_wallets = await prisma.user_wallet.findMany()
    * ```
    */
  get user_wallet(): Prisma.user_walletDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.users_transactions`: Exposes CRUD operations for the **users_transactions** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users_transactions
    * const users_transactions = await prisma.users_transactions.findMany()
    * ```
    */
  get users_transactions(): Prisma.users_transactionsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.withdrawl_history`: Exposes CRUD operations for the **withdrawl_history** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Withdrawl_histories
    * const withdrawl_histories = await prisma.withdrawl_history.findMany()
    * ```
    */
  get withdrawl_history(): Prisma.withdrawl_historyDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.16.2
   * Query Engine version: 1c57fdcd7e44b29b9313256c76699e91c3ac3c43
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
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

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "activity_logs" | "balances" | "buy_sell_order_response" | "buy_sell_pro_in_order" | "buy_sell_pro_limit_open" | "deposit_history" | "trade_fee" | "user_wallet" | "users_transactions" | "withdrawl_history"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      activity_logs: {
        payload: Prisma.$activity_logsPayload<ExtArgs>
        fields: Prisma.activity_logsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.activity_logsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.activity_logsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>
          }
          findFirst: {
            args: Prisma.activity_logsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.activity_logsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>
          }
          findMany: {
            args: Prisma.activity_logsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>[]
          }
          create: {
            args: Prisma.activity_logsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>
          }
          createMany: {
            args: Prisma.activity_logsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.activity_logsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>[]
          }
          delete: {
            args: Prisma.activity_logsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>
          }
          update: {
            args: Prisma.activity_logsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>
          }
          deleteMany: {
            args: Prisma.activity_logsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.activity_logsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.activity_logsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>[]
          }
          upsert: {
            args: Prisma.activity_logsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>
          }
          aggregate: {
            args: Prisma.Activity_logsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateActivity_logs>
          }
          groupBy: {
            args: Prisma.activity_logsGroupByArgs<ExtArgs>
            result: $Utils.Optional<Activity_logsGroupByOutputType>[]
          }
          count: {
            args: Prisma.activity_logsCountArgs<ExtArgs>
            result: $Utils.Optional<Activity_logsCountAggregateOutputType> | number
          }
        }
      }
      balances: {
        payload: Prisma.$balancesPayload<ExtArgs>
        fields: Prisma.balancesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.balancesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$balancesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.balancesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$balancesPayload>
          }
          findFirst: {
            args: Prisma.balancesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$balancesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.balancesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$balancesPayload>
          }
          findMany: {
            args: Prisma.balancesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$balancesPayload>[]
          }
          create: {
            args: Prisma.balancesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$balancesPayload>
          }
          createMany: {
            args: Prisma.balancesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.balancesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$balancesPayload>[]
          }
          delete: {
            args: Prisma.balancesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$balancesPayload>
          }
          update: {
            args: Prisma.balancesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$balancesPayload>
          }
          deleteMany: {
            args: Prisma.balancesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.balancesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.balancesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$balancesPayload>[]
          }
          upsert: {
            args: Prisma.balancesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$balancesPayload>
          }
          aggregate: {
            args: Prisma.BalancesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBalances>
          }
          groupBy: {
            args: Prisma.balancesGroupByArgs<ExtArgs>
            result: $Utils.Optional<BalancesGroupByOutputType>[]
          }
          count: {
            args: Prisma.balancesCountArgs<ExtArgs>
            result: $Utils.Optional<BalancesCountAggregateOutputType> | number
          }
        }
      }
      buy_sell_order_response: {
        payload: Prisma.$buy_sell_order_responsePayload<ExtArgs>
        fields: Prisma.buy_sell_order_responseFieldRefs
        operations: {
          findUnique: {
            args: Prisma.buy_sell_order_responseFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_order_responsePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.buy_sell_order_responseFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_order_responsePayload>
          }
          findFirst: {
            args: Prisma.buy_sell_order_responseFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_order_responsePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.buy_sell_order_responseFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_order_responsePayload>
          }
          findMany: {
            args: Prisma.buy_sell_order_responseFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_order_responsePayload>[]
          }
          create: {
            args: Prisma.buy_sell_order_responseCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_order_responsePayload>
          }
          createMany: {
            args: Prisma.buy_sell_order_responseCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.buy_sell_order_responseCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_order_responsePayload>[]
          }
          delete: {
            args: Prisma.buy_sell_order_responseDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_order_responsePayload>
          }
          update: {
            args: Prisma.buy_sell_order_responseUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_order_responsePayload>
          }
          deleteMany: {
            args: Prisma.buy_sell_order_responseDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.buy_sell_order_responseUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.buy_sell_order_responseUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_order_responsePayload>[]
          }
          upsert: {
            args: Prisma.buy_sell_order_responseUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_order_responsePayload>
          }
          aggregate: {
            args: Prisma.Buy_sell_order_responseAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBuy_sell_order_response>
          }
          groupBy: {
            args: Prisma.buy_sell_order_responseGroupByArgs<ExtArgs>
            result: $Utils.Optional<Buy_sell_order_responseGroupByOutputType>[]
          }
          count: {
            args: Prisma.buy_sell_order_responseCountArgs<ExtArgs>
            result: $Utils.Optional<Buy_sell_order_responseCountAggregateOutputType> | number
          }
        }
      }
      buy_sell_pro_in_order: {
        payload: Prisma.$buy_sell_pro_in_orderPayload<ExtArgs>
        fields: Prisma.buy_sell_pro_in_orderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.buy_sell_pro_in_orderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_in_orderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.buy_sell_pro_in_orderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_in_orderPayload>
          }
          findFirst: {
            args: Prisma.buy_sell_pro_in_orderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_in_orderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.buy_sell_pro_in_orderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_in_orderPayload>
          }
          findMany: {
            args: Prisma.buy_sell_pro_in_orderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_in_orderPayload>[]
          }
          create: {
            args: Prisma.buy_sell_pro_in_orderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_in_orderPayload>
          }
          createMany: {
            args: Prisma.buy_sell_pro_in_orderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.buy_sell_pro_in_orderCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_in_orderPayload>[]
          }
          delete: {
            args: Prisma.buy_sell_pro_in_orderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_in_orderPayload>
          }
          update: {
            args: Prisma.buy_sell_pro_in_orderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_in_orderPayload>
          }
          deleteMany: {
            args: Prisma.buy_sell_pro_in_orderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.buy_sell_pro_in_orderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.buy_sell_pro_in_orderUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_in_orderPayload>[]
          }
          upsert: {
            args: Prisma.buy_sell_pro_in_orderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_in_orderPayload>
          }
          aggregate: {
            args: Prisma.Buy_sell_pro_in_orderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBuy_sell_pro_in_order>
          }
          groupBy: {
            args: Prisma.buy_sell_pro_in_orderGroupByArgs<ExtArgs>
            result: $Utils.Optional<Buy_sell_pro_in_orderGroupByOutputType>[]
          }
          count: {
            args: Prisma.buy_sell_pro_in_orderCountArgs<ExtArgs>
            result: $Utils.Optional<Buy_sell_pro_in_orderCountAggregateOutputType> | number
          }
        }
      }
      buy_sell_pro_limit_open: {
        payload: Prisma.$buy_sell_pro_limit_openPayload<ExtArgs>
        fields: Prisma.buy_sell_pro_limit_openFieldRefs
        operations: {
          findUnique: {
            args: Prisma.buy_sell_pro_limit_openFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_limit_openPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.buy_sell_pro_limit_openFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_limit_openPayload>
          }
          findFirst: {
            args: Prisma.buy_sell_pro_limit_openFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_limit_openPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.buy_sell_pro_limit_openFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_limit_openPayload>
          }
          findMany: {
            args: Prisma.buy_sell_pro_limit_openFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_limit_openPayload>[]
          }
          create: {
            args: Prisma.buy_sell_pro_limit_openCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_limit_openPayload>
          }
          createMany: {
            args: Prisma.buy_sell_pro_limit_openCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.buy_sell_pro_limit_openCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_limit_openPayload>[]
          }
          delete: {
            args: Prisma.buy_sell_pro_limit_openDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_limit_openPayload>
          }
          update: {
            args: Prisma.buy_sell_pro_limit_openUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_limit_openPayload>
          }
          deleteMany: {
            args: Prisma.buy_sell_pro_limit_openDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.buy_sell_pro_limit_openUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.buy_sell_pro_limit_openUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_limit_openPayload>[]
          }
          upsert: {
            args: Prisma.buy_sell_pro_limit_openUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$buy_sell_pro_limit_openPayload>
          }
          aggregate: {
            args: Prisma.Buy_sell_pro_limit_openAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBuy_sell_pro_limit_open>
          }
          groupBy: {
            args: Prisma.buy_sell_pro_limit_openGroupByArgs<ExtArgs>
            result: $Utils.Optional<Buy_sell_pro_limit_openGroupByOutputType>[]
          }
          count: {
            args: Prisma.buy_sell_pro_limit_openCountArgs<ExtArgs>
            result: $Utils.Optional<Buy_sell_pro_limit_openCountAggregateOutputType> | number
          }
        }
      }
      deposit_history: {
        payload: Prisma.$deposit_historyPayload<ExtArgs>
        fields: Prisma.deposit_historyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.deposit_historyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$deposit_historyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.deposit_historyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$deposit_historyPayload>
          }
          findFirst: {
            args: Prisma.deposit_historyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$deposit_historyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.deposit_historyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$deposit_historyPayload>
          }
          findMany: {
            args: Prisma.deposit_historyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$deposit_historyPayload>[]
          }
          create: {
            args: Prisma.deposit_historyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$deposit_historyPayload>
          }
          createMany: {
            args: Prisma.deposit_historyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.deposit_historyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$deposit_historyPayload>[]
          }
          delete: {
            args: Prisma.deposit_historyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$deposit_historyPayload>
          }
          update: {
            args: Prisma.deposit_historyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$deposit_historyPayload>
          }
          deleteMany: {
            args: Prisma.deposit_historyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.deposit_historyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.deposit_historyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$deposit_historyPayload>[]
          }
          upsert: {
            args: Prisma.deposit_historyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$deposit_historyPayload>
          }
          aggregate: {
            args: Prisma.Deposit_historyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDeposit_history>
          }
          groupBy: {
            args: Prisma.deposit_historyGroupByArgs<ExtArgs>
            result: $Utils.Optional<Deposit_historyGroupByOutputType>[]
          }
          count: {
            args: Prisma.deposit_historyCountArgs<ExtArgs>
            result: $Utils.Optional<Deposit_historyCountAggregateOutputType> | number
          }
        }
      }
      trade_fee: {
        payload: Prisma.$trade_feePayload<ExtArgs>
        fields: Prisma.trade_feeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.trade_feeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trade_feePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.trade_feeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trade_feePayload>
          }
          findFirst: {
            args: Prisma.trade_feeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trade_feePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.trade_feeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trade_feePayload>
          }
          findMany: {
            args: Prisma.trade_feeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trade_feePayload>[]
          }
          create: {
            args: Prisma.trade_feeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trade_feePayload>
          }
          createMany: {
            args: Prisma.trade_feeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.trade_feeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trade_feePayload>[]
          }
          delete: {
            args: Prisma.trade_feeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trade_feePayload>
          }
          update: {
            args: Prisma.trade_feeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trade_feePayload>
          }
          deleteMany: {
            args: Prisma.trade_feeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.trade_feeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.trade_feeUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trade_feePayload>[]
          }
          upsert: {
            args: Prisma.trade_feeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$trade_feePayload>
          }
          aggregate: {
            args: Prisma.Trade_feeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTrade_fee>
          }
          groupBy: {
            args: Prisma.trade_feeGroupByArgs<ExtArgs>
            result: $Utils.Optional<Trade_feeGroupByOutputType>[]
          }
          count: {
            args: Prisma.trade_feeCountArgs<ExtArgs>
            result: $Utils.Optional<Trade_feeCountAggregateOutputType> | number
          }
        }
      }
      user_wallet: {
        payload: Prisma.$user_walletPayload<ExtArgs>
        fields: Prisma.user_walletFieldRefs
        operations: {
          findUnique: {
            args: Prisma.user_walletFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_walletPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.user_walletFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_walletPayload>
          }
          findFirst: {
            args: Prisma.user_walletFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_walletPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.user_walletFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_walletPayload>
          }
          findMany: {
            args: Prisma.user_walletFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_walletPayload>[]
          }
          create: {
            args: Prisma.user_walletCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_walletPayload>
          }
          createMany: {
            args: Prisma.user_walletCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.user_walletCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_walletPayload>[]
          }
          delete: {
            args: Prisma.user_walletDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_walletPayload>
          }
          update: {
            args: Prisma.user_walletUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_walletPayload>
          }
          deleteMany: {
            args: Prisma.user_walletDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.user_walletUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.user_walletUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_walletPayload>[]
          }
          upsert: {
            args: Prisma.user_walletUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_walletPayload>
          }
          aggregate: {
            args: Prisma.User_walletAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser_wallet>
          }
          groupBy: {
            args: Prisma.user_walletGroupByArgs<ExtArgs>
            result: $Utils.Optional<User_walletGroupByOutputType>[]
          }
          count: {
            args: Prisma.user_walletCountArgs<ExtArgs>
            result: $Utils.Optional<User_walletCountAggregateOutputType> | number
          }
        }
      }
      users_transactions: {
        payload: Prisma.$users_transactionsPayload<ExtArgs>
        fields: Prisma.users_transactionsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.users_transactionsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$users_transactionsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.users_transactionsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$users_transactionsPayload>
          }
          findFirst: {
            args: Prisma.users_transactionsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$users_transactionsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.users_transactionsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$users_transactionsPayload>
          }
          findMany: {
            args: Prisma.users_transactionsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$users_transactionsPayload>[]
          }
          create: {
            args: Prisma.users_transactionsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$users_transactionsPayload>
          }
          createMany: {
            args: Prisma.users_transactionsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.users_transactionsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$users_transactionsPayload>[]
          }
          delete: {
            args: Prisma.users_transactionsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$users_transactionsPayload>
          }
          update: {
            args: Prisma.users_transactionsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$users_transactionsPayload>
          }
          deleteMany: {
            args: Prisma.users_transactionsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.users_transactionsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.users_transactionsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$users_transactionsPayload>[]
          }
          upsert: {
            args: Prisma.users_transactionsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$users_transactionsPayload>
          }
          aggregate: {
            args: Prisma.Users_transactionsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsers_transactions>
          }
          groupBy: {
            args: Prisma.users_transactionsGroupByArgs<ExtArgs>
            result: $Utils.Optional<Users_transactionsGroupByOutputType>[]
          }
          count: {
            args: Prisma.users_transactionsCountArgs<ExtArgs>
            result: $Utils.Optional<Users_transactionsCountAggregateOutputType> | number
          }
        }
      }
      withdrawl_history: {
        payload: Prisma.$withdrawl_historyPayload<ExtArgs>
        fields: Prisma.withdrawl_historyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.withdrawl_historyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$withdrawl_historyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.withdrawl_historyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$withdrawl_historyPayload>
          }
          findFirst: {
            args: Prisma.withdrawl_historyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$withdrawl_historyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.withdrawl_historyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$withdrawl_historyPayload>
          }
          findMany: {
            args: Prisma.withdrawl_historyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$withdrawl_historyPayload>[]
          }
          create: {
            args: Prisma.withdrawl_historyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$withdrawl_historyPayload>
          }
          createMany: {
            args: Prisma.withdrawl_historyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.withdrawl_historyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$withdrawl_historyPayload>[]
          }
          delete: {
            args: Prisma.withdrawl_historyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$withdrawl_historyPayload>
          }
          update: {
            args: Prisma.withdrawl_historyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$withdrawl_historyPayload>
          }
          deleteMany: {
            args: Prisma.withdrawl_historyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.withdrawl_historyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.withdrawl_historyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$withdrawl_historyPayload>[]
          }
          upsert: {
            args: Prisma.withdrawl_historyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$withdrawl_historyPayload>
          }
          aggregate: {
            args: Prisma.Withdrawl_historyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWithdrawl_history>
          }
          groupBy: {
            args: Prisma.withdrawl_historyGroupByArgs<ExtArgs>
            result: $Utils.Optional<Withdrawl_historyGroupByOutputType>[]
          }
          count: {
            args: Prisma.withdrawl_historyCountArgs<ExtArgs>
            result: $Utils.Optional<Withdrawl_historyCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    activity_logs?: activity_logsOmit
    balances?: balancesOmit
    buy_sell_order_response?: buy_sell_order_responseOmit
    buy_sell_pro_in_order?: buy_sell_pro_in_orderOmit
    buy_sell_pro_limit_open?: buy_sell_pro_limit_openOmit
    deposit_history?: deposit_historyOmit
    trade_fee?: trade_feeOmit
    user_wallet?: user_walletOmit
    users_transactions?: users_transactionsOmit
    withdrawl_history?: withdrawl_historyOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */



  /**
   * Models
   */

  /**
   * Model activity_logs
   */

  export type AggregateActivity_logs = {
    _count: Activity_logsCountAggregateOutputType | null
    _avg: Activity_logsAvgAggregateOutputType | null
    _sum: Activity_logsSumAggregateOutputType | null
    _min: Activity_logsMinAggregateOutputType | null
    _max: Activity_logsMaxAggregateOutputType | null
  }

  export type Activity_logsAvgAggregateOutputType = {
    id: number | null
  }

  export type Activity_logsSumAggregateOutputType = {
    id: number | null
  }

  export type Activity_logsMinAggregateOutputType = {
    id: number | null
    user_id: string | null
    ip_address: string | null
    activity_type: string | null
    device_type: string | null
    device_info: string | null
    location: string | null
    timestamp: Date | null
  }

  export type Activity_logsMaxAggregateOutputType = {
    id: number | null
    user_id: string | null
    ip_address: string | null
    activity_type: string | null
    device_type: string | null
    device_info: string | null
    location: string | null
    timestamp: Date | null
  }

  export type Activity_logsCountAggregateOutputType = {
    id: number
    user_id: number
    ip_address: number
    activity_type: number
    device_type: number
    device_info: number
    location: number
    timestamp: number
    _all: number
  }


  export type Activity_logsAvgAggregateInputType = {
    id?: true
  }

  export type Activity_logsSumAggregateInputType = {
    id?: true
  }

  export type Activity_logsMinAggregateInputType = {
    id?: true
    user_id?: true
    ip_address?: true
    activity_type?: true
    device_type?: true
    device_info?: true
    location?: true
    timestamp?: true
  }

  export type Activity_logsMaxAggregateInputType = {
    id?: true
    user_id?: true
    ip_address?: true
    activity_type?: true
    device_type?: true
    device_info?: true
    location?: true
    timestamp?: true
  }

  export type Activity_logsCountAggregateInputType = {
    id?: true
    user_id?: true
    ip_address?: true
    activity_type?: true
    device_type?: true
    device_info?: true
    location?: true
    timestamp?: true
    _all?: true
  }

  export type Activity_logsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which activity_logs to aggregate.
     */
    where?: activity_logsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of activity_logs to fetch.
     */
    orderBy?: activity_logsOrderByWithRelationInput | activity_logsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: activity_logsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` activity_logs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` activity_logs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned activity_logs
    **/
    _count?: true | Activity_logsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Activity_logsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Activity_logsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Activity_logsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Activity_logsMaxAggregateInputType
  }

  export type GetActivity_logsAggregateType<T extends Activity_logsAggregateArgs> = {
        [P in keyof T & keyof AggregateActivity_logs]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateActivity_logs[P]>
      : GetScalarType<T[P], AggregateActivity_logs[P]>
  }




  export type activity_logsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: activity_logsWhereInput
    orderBy?: activity_logsOrderByWithAggregationInput | activity_logsOrderByWithAggregationInput[]
    by: Activity_logsScalarFieldEnum[] | Activity_logsScalarFieldEnum
    having?: activity_logsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Activity_logsCountAggregateInputType | true
    _avg?: Activity_logsAvgAggregateInputType
    _sum?: Activity_logsSumAggregateInputType
    _min?: Activity_logsMinAggregateInputType
    _max?: Activity_logsMaxAggregateInputType
  }

  export type Activity_logsGroupByOutputType = {
    id: number
    user_id: string
    ip_address: string
    activity_type: string
    device_type: string
    device_info: string
    location: string | null
    timestamp: Date
    _count: Activity_logsCountAggregateOutputType | null
    _avg: Activity_logsAvgAggregateOutputType | null
    _sum: Activity_logsSumAggregateOutputType | null
    _min: Activity_logsMinAggregateOutputType | null
    _max: Activity_logsMaxAggregateOutputType | null
  }

  type GetActivity_logsGroupByPayload<T extends activity_logsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Activity_logsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Activity_logsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Activity_logsGroupByOutputType[P]>
            : GetScalarType<T[P], Activity_logsGroupByOutputType[P]>
        }
      >
    >


  export type activity_logsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    ip_address?: boolean
    activity_type?: boolean
    device_type?: boolean
    device_info?: boolean
    location?: boolean
    timestamp?: boolean
  }, ExtArgs["result"]["activity_logs"]>

  export type activity_logsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    ip_address?: boolean
    activity_type?: boolean
    device_type?: boolean
    device_info?: boolean
    location?: boolean
    timestamp?: boolean
  }, ExtArgs["result"]["activity_logs"]>

  export type activity_logsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    ip_address?: boolean
    activity_type?: boolean
    device_type?: boolean
    device_info?: boolean
    location?: boolean
    timestamp?: boolean
  }, ExtArgs["result"]["activity_logs"]>

  export type activity_logsSelectScalar = {
    id?: boolean
    user_id?: boolean
    ip_address?: boolean
    activity_type?: boolean
    device_type?: boolean
    device_info?: boolean
    location?: boolean
    timestamp?: boolean
  }

  export type activity_logsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "ip_address" | "activity_type" | "device_type" | "device_info" | "location" | "timestamp", ExtArgs["result"]["activity_logs"]>

  export type $activity_logsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "activity_logs"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      user_id: string
      ip_address: string
      activity_type: string
      device_type: string
      device_info: string
      location: string | null
      timestamp: Date
    }, ExtArgs["result"]["activity_logs"]>
    composites: {}
  }

  type activity_logsGetPayload<S extends boolean | null | undefined | activity_logsDefaultArgs> = $Result.GetResult<Prisma.$activity_logsPayload, S>

  type activity_logsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<activity_logsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Activity_logsCountAggregateInputType | true
    }

  export interface activity_logsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['activity_logs'], meta: { name: 'activity_logs' } }
    /**
     * Find zero or one Activity_logs that matches the filter.
     * @param {activity_logsFindUniqueArgs} args - Arguments to find a Activity_logs
     * @example
     * // Get one Activity_logs
     * const activity_logs = await prisma.activity_logs.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends activity_logsFindUniqueArgs>(args: SelectSubset<T, activity_logsFindUniqueArgs<ExtArgs>>): Prisma__activity_logsClient<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Activity_logs that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {activity_logsFindUniqueOrThrowArgs} args - Arguments to find a Activity_logs
     * @example
     * // Get one Activity_logs
     * const activity_logs = await prisma.activity_logs.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends activity_logsFindUniqueOrThrowArgs>(args: SelectSubset<T, activity_logsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__activity_logsClient<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Activity_logs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {activity_logsFindFirstArgs} args - Arguments to find a Activity_logs
     * @example
     * // Get one Activity_logs
     * const activity_logs = await prisma.activity_logs.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends activity_logsFindFirstArgs>(args?: SelectSubset<T, activity_logsFindFirstArgs<ExtArgs>>): Prisma__activity_logsClient<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Activity_logs that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {activity_logsFindFirstOrThrowArgs} args - Arguments to find a Activity_logs
     * @example
     * // Get one Activity_logs
     * const activity_logs = await prisma.activity_logs.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends activity_logsFindFirstOrThrowArgs>(args?: SelectSubset<T, activity_logsFindFirstOrThrowArgs<ExtArgs>>): Prisma__activity_logsClient<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Activity_logs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {activity_logsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Activity_logs
     * const activity_logs = await prisma.activity_logs.findMany()
     * 
     * // Get first 10 Activity_logs
     * const activity_logs = await prisma.activity_logs.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const activity_logsWithIdOnly = await prisma.activity_logs.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends activity_logsFindManyArgs>(args?: SelectSubset<T, activity_logsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Activity_logs.
     * @param {activity_logsCreateArgs} args - Arguments to create a Activity_logs.
     * @example
     * // Create one Activity_logs
     * const Activity_logs = await prisma.activity_logs.create({
     *   data: {
     *     // ... data to create a Activity_logs
     *   }
     * })
     * 
     */
    create<T extends activity_logsCreateArgs>(args: SelectSubset<T, activity_logsCreateArgs<ExtArgs>>): Prisma__activity_logsClient<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Activity_logs.
     * @param {activity_logsCreateManyArgs} args - Arguments to create many Activity_logs.
     * @example
     * // Create many Activity_logs
     * const activity_logs = await prisma.activity_logs.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends activity_logsCreateManyArgs>(args?: SelectSubset<T, activity_logsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Activity_logs and returns the data saved in the database.
     * @param {activity_logsCreateManyAndReturnArgs} args - Arguments to create many Activity_logs.
     * @example
     * // Create many Activity_logs
     * const activity_logs = await prisma.activity_logs.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Activity_logs and only return the `id`
     * const activity_logsWithIdOnly = await prisma.activity_logs.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends activity_logsCreateManyAndReturnArgs>(args?: SelectSubset<T, activity_logsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Activity_logs.
     * @param {activity_logsDeleteArgs} args - Arguments to delete one Activity_logs.
     * @example
     * // Delete one Activity_logs
     * const Activity_logs = await prisma.activity_logs.delete({
     *   where: {
     *     // ... filter to delete one Activity_logs
     *   }
     * })
     * 
     */
    delete<T extends activity_logsDeleteArgs>(args: SelectSubset<T, activity_logsDeleteArgs<ExtArgs>>): Prisma__activity_logsClient<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Activity_logs.
     * @param {activity_logsUpdateArgs} args - Arguments to update one Activity_logs.
     * @example
     * // Update one Activity_logs
     * const activity_logs = await prisma.activity_logs.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends activity_logsUpdateArgs>(args: SelectSubset<T, activity_logsUpdateArgs<ExtArgs>>): Prisma__activity_logsClient<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Activity_logs.
     * @param {activity_logsDeleteManyArgs} args - Arguments to filter Activity_logs to delete.
     * @example
     * // Delete a few Activity_logs
     * const { count } = await prisma.activity_logs.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends activity_logsDeleteManyArgs>(args?: SelectSubset<T, activity_logsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Activity_logs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {activity_logsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Activity_logs
     * const activity_logs = await prisma.activity_logs.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends activity_logsUpdateManyArgs>(args: SelectSubset<T, activity_logsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Activity_logs and returns the data updated in the database.
     * @param {activity_logsUpdateManyAndReturnArgs} args - Arguments to update many Activity_logs.
     * @example
     * // Update many Activity_logs
     * const activity_logs = await prisma.activity_logs.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Activity_logs and only return the `id`
     * const activity_logsWithIdOnly = await prisma.activity_logs.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends activity_logsUpdateManyAndReturnArgs>(args: SelectSubset<T, activity_logsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Activity_logs.
     * @param {activity_logsUpsertArgs} args - Arguments to update or create a Activity_logs.
     * @example
     * // Update or create a Activity_logs
     * const activity_logs = await prisma.activity_logs.upsert({
     *   create: {
     *     // ... data to create a Activity_logs
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Activity_logs we want to update
     *   }
     * })
     */
    upsert<T extends activity_logsUpsertArgs>(args: SelectSubset<T, activity_logsUpsertArgs<ExtArgs>>): Prisma__activity_logsClient<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Activity_logs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {activity_logsCountArgs} args - Arguments to filter Activity_logs to count.
     * @example
     * // Count the number of Activity_logs
     * const count = await prisma.activity_logs.count({
     *   where: {
     *     // ... the filter for the Activity_logs we want to count
     *   }
     * })
    **/
    count<T extends activity_logsCountArgs>(
      args?: Subset<T, activity_logsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Activity_logsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Activity_logs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Activity_logsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Activity_logsAggregateArgs>(args: Subset<T, Activity_logsAggregateArgs>): Prisma.PrismaPromise<GetActivity_logsAggregateType<T>>

    /**
     * Group by Activity_logs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {activity_logsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends activity_logsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: activity_logsGroupByArgs['orderBy'] }
        : { orderBy?: activity_logsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, activity_logsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetActivity_logsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the activity_logs model
   */
  readonly fields: activity_logsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for activity_logs.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__activity_logsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the activity_logs model
   */
  interface activity_logsFieldRefs {
    readonly id: FieldRef<"activity_logs", 'Int'>
    readonly user_id: FieldRef<"activity_logs", 'String'>
    readonly ip_address: FieldRef<"activity_logs", 'String'>
    readonly activity_type: FieldRef<"activity_logs", 'String'>
    readonly device_type: FieldRef<"activity_logs", 'String'>
    readonly device_info: FieldRef<"activity_logs", 'String'>
    readonly location: FieldRef<"activity_logs", 'String'>
    readonly timestamp: FieldRef<"activity_logs", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * activity_logs findUnique
   */
  export type activity_logsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Filter, which activity_logs to fetch.
     */
    where: activity_logsWhereUniqueInput
  }

  /**
   * activity_logs findUniqueOrThrow
   */
  export type activity_logsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Filter, which activity_logs to fetch.
     */
    where: activity_logsWhereUniqueInput
  }

  /**
   * activity_logs findFirst
   */
  export type activity_logsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Filter, which activity_logs to fetch.
     */
    where?: activity_logsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of activity_logs to fetch.
     */
    orderBy?: activity_logsOrderByWithRelationInput | activity_logsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for activity_logs.
     */
    cursor?: activity_logsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` activity_logs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` activity_logs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of activity_logs.
     */
    distinct?: Activity_logsScalarFieldEnum | Activity_logsScalarFieldEnum[]
  }

  /**
   * activity_logs findFirstOrThrow
   */
  export type activity_logsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Filter, which activity_logs to fetch.
     */
    where?: activity_logsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of activity_logs to fetch.
     */
    orderBy?: activity_logsOrderByWithRelationInput | activity_logsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for activity_logs.
     */
    cursor?: activity_logsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` activity_logs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` activity_logs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of activity_logs.
     */
    distinct?: Activity_logsScalarFieldEnum | Activity_logsScalarFieldEnum[]
  }

  /**
   * activity_logs findMany
   */
  export type activity_logsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Filter, which activity_logs to fetch.
     */
    where?: activity_logsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of activity_logs to fetch.
     */
    orderBy?: activity_logsOrderByWithRelationInput | activity_logsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing activity_logs.
     */
    cursor?: activity_logsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` activity_logs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` activity_logs.
     */
    skip?: number
    distinct?: Activity_logsScalarFieldEnum | Activity_logsScalarFieldEnum[]
  }

  /**
   * activity_logs create
   */
  export type activity_logsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * The data needed to create a activity_logs.
     */
    data: XOR<activity_logsCreateInput, activity_logsUncheckedCreateInput>
  }

  /**
   * activity_logs createMany
   */
  export type activity_logsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many activity_logs.
     */
    data: activity_logsCreateManyInput | activity_logsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * activity_logs createManyAndReturn
   */
  export type activity_logsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * The data used to create many activity_logs.
     */
    data: activity_logsCreateManyInput | activity_logsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * activity_logs update
   */
  export type activity_logsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * The data needed to update a activity_logs.
     */
    data: XOR<activity_logsUpdateInput, activity_logsUncheckedUpdateInput>
    /**
     * Choose, which activity_logs to update.
     */
    where: activity_logsWhereUniqueInput
  }

  /**
   * activity_logs updateMany
   */
  export type activity_logsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update activity_logs.
     */
    data: XOR<activity_logsUpdateManyMutationInput, activity_logsUncheckedUpdateManyInput>
    /**
     * Filter which activity_logs to update
     */
    where?: activity_logsWhereInput
    /**
     * Limit how many activity_logs to update.
     */
    limit?: number
  }

  /**
   * activity_logs updateManyAndReturn
   */
  export type activity_logsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * The data used to update activity_logs.
     */
    data: XOR<activity_logsUpdateManyMutationInput, activity_logsUncheckedUpdateManyInput>
    /**
     * Filter which activity_logs to update
     */
    where?: activity_logsWhereInput
    /**
     * Limit how many activity_logs to update.
     */
    limit?: number
  }

  /**
   * activity_logs upsert
   */
  export type activity_logsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * The filter to search for the activity_logs to update in case it exists.
     */
    where: activity_logsWhereUniqueInput
    /**
     * In case the activity_logs found by the `where` argument doesn't exist, create a new activity_logs with this data.
     */
    create: XOR<activity_logsCreateInput, activity_logsUncheckedCreateInput>
    /**
     * In case the activity_logs was found with the provided `where` argument, update it with this data.
     */
    update: XOR<activity_logsUpdateInput, activity_logsUncheckedUpdateInput>
  }

  /**
   * activity_logs delete
   */
  export type activity_logsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Filter which activity_logs to delete.
     */
    where: activity_logsWhereUniqueInput
  }

  /**
   * activity_logs deleteMany
   */
  export type activity_logsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which activity_logs to delete
     */
    where?: activity_logsWhereInput
    /**
     * Limit how many activity_logs to delete.
     */
    limit?: number
  }

  /**
   * activity_logs without action
   */
  export type activity_logsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
  }


  /**
   * Model balances
   */

  export type AggregateBalances = {
    _count: BalancesCountAggregateOutputType | null
    _avg: BalancesAvgAggregateOutputType | null
    _sum: BalancesSumAggregateOutputType | null
    _min: BalancesMinAggregateOutputType | null
    _max: BalancesMaxAggregateOutputType | null
  }

  export type BalancesAvgAggregateOutputType = {
    id: number | null
    main_balance: Decimal | null
    locked_balance: Decimal | null
    current_balance: Decimal | null
  }

  export type BalancesSumAggregateOutputType = {
    id: number | null
    main_balance: Decimal | null
    locked_balance: Decimal | null
    current_balance: Decimal | null
  }

  export type BalancesMinAggregateOutputType = {
    id: number | null
    user_id: string | null
    currency_id: string | null
    main_balance: Decimal | null
    locked_balance: Decimal | null
    current_balance: Decimal | null
    updated_at: Date | null
    created_at: Date | null
  }

  export type BalancesMaxAggregateOutputType = {
    id: number | null
    user_id: string | null
    currency_id: string | null
    main_balance: Decimal | null
    locked_balance: Decimal | null
    current_balance: Decimal | null
    updated_at: Date | null
    created_at: Date | null
  }

  export type BalancesCountAggregateOutputType = {
    id: number
    user_id: number
    currency_id: number
    main_balance: number
    locked_balance: number
    current_balance: number
    updated_at: number
    created_at: number
    _all: number
  }


  export type BalancesAvgAggregateInputType = {
    id?: true
    main_balance?: true
    locked_balance?: true
    current_balance?: true
  }

  export type BalancesSumAggregateInputType = {
    id?: true
    main_balance?: true
    locked_balance?: true
    current_balance?: true
  }

  export type BalancesMinAggregateInputType = {
    id?: true
    user_id?: true
    currency_id?: true
    main_balance?: true
    locked_balance?: true
    current_balance?: true
    updated_at?: true
    created_at?: true
  }

  export type BalancesMaxAggregateInputType = {
    id?: true
    user_id?: true
    currency_id?: true
    main_balance?: true
    locked_balance?: true
    current_balance?: true
    updated_at?: true
    created_at?: true
  }

  export type BalancesCountAggregateInputType = {
    id?: true
    user_id?: true
    currency_id?: true
    main_balance?: true
    locked_balance?: true
    current_balance?: true
    updated_at?: true
    created_at?: true
    _all?: true
  }

  export type BalancesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which balances to aggregate.
     */
    where?: balancesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of balances to fetch.
     */
    orderBy?: balancesOrderByWithRelationInput | balancesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: balancesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` balances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` balances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned balances
    **/
    _count?: true | BalancesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BalancesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BalancesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BalancesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BalancesMaxAggregateInputType
  }

  export type GetBalancesAggregateType<T extends BalancesAggregateArgs> = {
        [P in keyof T & keyof AggregateBalances]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBalances[P]>
      : GetScalarType<T[P], AggregateBalances[P]>
  }




  export type balancesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: balancesWhereInput
    orderBy?: balancesOrderByWithAggregationInput | balancesOrderByWithAggregationInput[]
    by: BalancesScalarFieldEnum[] | BalancesScalarFieldEnum
    having?: balancesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BalancesCountAggregateInputType | true
    _avg?: BalancesAvgAggregateInputType
    _sum?: BalancesSumAggregateInputType
    _min?: BalancesMinAggregateInputType
    _max?: BalancesMaxAggregateInputType
  }

  export type BalancesGroupByOutputType = {
    id: number
    user_id: string
    currency_id: string
    main_balance: Decimal
    locked_balance: Decimal
    current_balance: Decimal
    updated_at: Date | null
    created_at: Date
    _count: BalancesCountAggregateOutputType | null
    _avg: BalancesAvgAggregateOutputType | null
    _sum: BalancesSumAggregateOutputType | null
    _min: BalancesMinAggregateOutputType | null
    _max: BalancesMaxAggregateOutputType | null
  }

  type GetBalancesGroupByPayload<T extends balancesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BalancesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BalancesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BalancesGroupByOutputType[P]>
            : GetScalarType<T[P], BalancesGroupByOutputType[P]>
        }
      >
    >


  export type balancesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    currency_id?: boolean
    main_balance?: boolean
    locked_balance?: boolean
    current_balance?: boolean
    updated_at?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["balances"]>

  export type balancesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    currency_id?: boolean
    main_balance?: boolean
    locked_balance?: boolean
    current_balance?: boolean
    updated_at?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["balances"]>

  export type balancesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    currency_id?: boolean
    main_balance?: boolean
    locked_balance?: boolean
    current_balance?: boolean
    updated_at?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["balances"]>

  export type balancesSelectScalar = {
    id?: boolean
    user_id?: boolean
    currency_id?: boolean
    main_balance?: boolean
    locked_balance?: boolean
    current_balance?: boolean
    updated_at?: boolean
    created_at?: boolean
  }

  export type balancesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "currency_id" | "main_balance" | "locked_balance" | "current_balance" | "updated_at" | "created_at", ExtArgs["result"]["balances"]>

  export type $balancesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "balances"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      user_id: string
      currency_id: string
      main_balance: Prisma.Decimal
      locked_balance: Prisma.Decimal
      current_balance: Prisma.Decimal
      updated_at: Date | null
      created_at: Date
    }, ExtArgs["result"]["balances"]>
    composites: {}
  }

  type balancesGetPayload<S extends boolean | null | undefined | balancesDefaultArgs> = $Result.GetResult<Prisma.$balancesPayload, S>

  type balancesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<balancesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BalancesCountAggregateInputType | true
    }

  export interface balancesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['balances'], meta: { name: 'balances' } }
    /**
     * Find zero or one Balances that matches the filter.
     * @param {balancesFindUniqueArgs} args - Arguments to find a Balances
     * @example
     * // Get one Balances
     * const balances = await prisma.balances.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends balancesFindUniqueArgs>(args: SelectSubset<T, balancesFindUniqueArgs<ExtArgs>>): Prisma__balancesClient<$Result.GetResult<Prisma.$balancesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Balances that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {balancesFindUniqueOrThrowArgs} args - Arguments to find a Balances
     * @example
     * // Get one Balances
     * const balances = await prisma.balances.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends balancesFindUniqueOrThrowArgs>(args: SelectSubset<T, balancesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__balancesClient<$Result.GetResult<Prisma.$balancesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Balances that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {balancesFindFirstArgs} args - Arguments to find a Balances
     * @example
     * // Get one Balances
     * const balances = await prisma.balances.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends balancesFindFirstArgs>(args?: SelectSubset<T, balancesFindFirstArgs<ExtArgs>>): Prisma__balancesClient<$Result.GetResult<Prisma.$balancesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Balances that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {balancesFindFirstOrThrowArgs} args - Arguments to find a Balances
     * @example
     * // Get one Balances
     * const balances = await prisma.balances.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends balancesFindFirstOrThrowArgs>(args?: SelectSubset<T, balancesFindFirstOrThrowArgs<ExtArgs>>): Prisma__balancesClient<$Result.GetResult<Prisma.$balancesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Balances that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {balancesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Balances
     * const balances = await prisma.balances.findMany()
     * 
     * // Get first 10 Balances
     * const balances = await prisma.balances.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const balancesWithIdOnly = await prisma.balances.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends balancesFindManyArgs>(args?: SelectSubset<T, balancesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$balancesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Balances.
     * @param {balancesCreateArgs} args - Arguments to create a Balances.
     * @example
     * // Create one Balances
     * const Balances = await prisma.balances.create({
     *   data: {
     *     // ... data to create a Balances
     *   }
     * })
     * 
     */
    create<T extends balancesCreateArgs>(args: SelectSubset<T, balancesCreateArgs<ExtArgs>>): Prisma__balancesClient<$Result.GetResult<Prisma.$balancesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Balances.
     * @param {balancesCreateManyArgs} args - Arguments to create many Balances.
     * @example
     * // Create many Balances
     * const balances = await prisma.balances.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends balancesCreateManyArgs>(args?: SelectSubset<T, balancesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Balances and returns the data saved in the database.
     * @param {balancesCreateManyAndReturnArgs} args - Arguments to create many Balances.
     * @example
     * // Create many Balances
     * const balances = await prisma.balances.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Balances and only return the `id`
     * const balancesWithIdOnly = await prisma.balances.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends balancesCreateManyAndReturnArgs>(args?: SelectSubset<T, balancesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$balancesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Balances.
     * @param {balancesDeleteArgs} args - Arguments to delete one Balances.
     * @example
     * // Delete one Balances
     * const Balances = await prisma.balances.delete({
     *   where: {
     *     // ... filter to delete one Balances
     *   }
     * })
     * 
     */
    delete<T extends balancesDeleteArgs>(args: SelectSubset<T, balancesDeleteArgs<ExtArgs>>): Prisma__balancesClient<$Result.GetResult<Prisma.$balancesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Balances.
     * @param {balancesUpdateArgs} args - Arguments to update one Balances.
     * @example
     * // Update one Balances
     * const balances = await prisma.balances.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends balancesUpdateArgs>(args: SelectSubset<T, balancesUpdateArgs<ExtArgs>>): Prisma__balancesClient<$Result.GetResult<Prisma.$balancesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Balances.
     * @param {balancesDeleteManyArgs} args - Arguments to filter Balances to delete.
     * @example
     * // Delete a few Balances
     * const { count } = await prisma.balances.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends balancesDeleteManyArgs>(args?: SelectSubset<T, balancesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Balances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {balancesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Balances
     * const balances = await prisma.balances.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends balancesUpdateManyArgs>(args: SelectSubset<T, balancesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Balances and returns the data updated in the database.
     * @param {balancesUpdateManyAndReturnArgs} args - Arguments to update many Balances.
     * @example
     * // Update many Balances
     * const balances = await prisma.balances.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Balances and only return the `id`
     * const balancesWithIdOnly = await prisma.balances.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends balancesUpdateManyAndReturnArgs>(args: SelectSubset<T, balancesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$balancesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Balances.
     * @param {balancesUpsertArgs} args - Arguments to update or create a Balances.
     * @example
     * // Update or create a Balances
     * const balances = await prisma.balances.upsert({
     *   create: {
     *     // ... data to create a Balances
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Balances we want to update
     *   }
     * })
     */
    upsert<T extends balancesUpsertArgs>(args: SelectSubset<T, balancesUpsertArgs<ExtArgs>>): Prisma__balancesClient<$Result.GetResult<Prisma.$balancesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Balances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {balancesCountArgs} args - Arguments to filter Balances to count.
     * @example
     * // Count the number of Balances
     * const count = await prisma.balances.count({
     *   where: {
     *     // ... the filter for the Balances we want to count
     *   }
     * })
    **/
    count<T extends balancesCountArgs>(
      args?: Subset<T, balancesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BalancesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Balances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BalancesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BalancesAggregateArgs>(args: Subset<T, BalancesAggregateArgs>): Prisma.PrismaPromise<GetBalancesAggregateType<T>>

    /**
     * Group by Balances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {balancesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends balancesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: balancesGroupByArgs['orderBy'] }
        : { orderBy?: balancesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, balancesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBalancesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the balances model
   */
  readonly fields: balancesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for balances.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__balancesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the balances model
   */
  interface balancesFieldRefs {
    readonly id: FieldRef<"balances", 'Int'>
    readonly user_id: FieldRef<"balances", 'String'>
    readonly currency_id: FieldRef<"balances", 'String'>
    readonly main_balance: FieldRef<"balances", 'Decimal'>
    readonly locked_balance: FieldRef<"balances", 'Decimal'>
    readonly current_balance: FieldRef<"balances", 'Decimal'>
    readonly updated_at: FieldRef<"balances", 'DateTime'>
    readonly created_at: FieldRef<"balances", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * balances findUnique
   */
  export type balancesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the balances
     */
    select?: balancesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the balances
     */
    omit?: balancesOmit<ExtArgs> | null
    /**
     * Filter, which balances to fetch.
     */
    where: balancesWhereUniqueInput
  }

  /**
   * balances findUniqueOrThrow
   */
  export type balancesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the balances
     */
    select?: balancesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the balances
     */
    omit?: balancesOmit<ExtArgs> | null
    /**
     * Filter, which balances to fetch.
     */
    where: balancesWhereUniqueInput
  }

  /**
   * balances findFirst
   */
  export type balancesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the balances
     */
    select?: balancesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the balances
     */
    omit?: balancesOmit<ExtArgs> | null
    /**
     * Filter, which balances to fetch.
     */
    where?: balancesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of balances to fetch.
     */
    orderBy?: balancesOrderByWithRelationInput | balancesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for balances.
     */
    cursor?: balancesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` balances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` balances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of balances.
     */
    distinct?: BalancesScalarFieldEnum | BalancesScalarFieldEnum[]
  }

  /**
   * balances findFirstOrThrow
   */
  export type balancesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the balances
     */
    select?: balancesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the balances
     */
    omit?: balancesOmit<ExtArgs> | null
    /**
     * Filter, which balances to fetch.
     */
    where?: balancesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of balances to fetch.
     */
    orderBy?: balancesOrderByWithRelationInput | balancesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for balances.
     */
    cursor?: balancesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` balances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` balances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of balances.
     */
    distinct?: BalancesScalarFieldEnum | BalancesScalarFieldEnum[]
  }

  /**
   * balances findMany
   */
  export type balancesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the balances
     */
    select?: balancesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the balances
     */
    omit?: balancesOmit<ExtArgs> | null
    /**
     * Filter, which balances to fetch.
     */
    where?: balancesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of balances to fetch.
     */
    orderBy?: balancesOrderByWithRelationInput | balancesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing balances.
     */
    cursor?: balancesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` balances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` balances.
     */
    skip?: number
    distinct?: BalancesScalarFieldEnum | BalancesScalarFieldEnum[]
  }

  /**
   * balances create
   */
  export type balancesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the balances
     */
    select?: balancesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the balances
     */
    omit?: balancesOmit<ExtArgs> | null
    /**
     * The data needed to create a balances.
     */
    data: XOR<balancesCreateInput, balancesUncheckedCreateInput>
  }

  /**
   * balances createMany
   */
  export type balancesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many balances.
     */
    data: balancesCreateManyInput | balancesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * balances createManyAndReturn
   */
  export type balancesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the balances
     */
    select?: balancesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the balances
     */
    omit?: balancesOmit<ExtArgs> | null
    /**
     * The data used to create many balances.
     */
    data: balancesCreateManyInput | balancesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * balances update
   */
  export type balancesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the balances
     */
    select?: balancesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the balances
     */
    omit?: balancesOmit<ExtArgs> | null
    /**
     * The data needed to update a balances.
     */
    data: XOR<balancesUpdateInput, balancesUncheckedUpdateInput>
    /**
     * Choose, which balances to update.
     */
    where: balancesWhereUniqueInput
  }

  /**
   * balances updateMany
   */
  export type balancesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update balances.
     */
    data: XOR<balancesUpdateManyMutationInput, balancesUncheckedUpdateManyInput>
    /**
     * Filter which balances to update
     */
    where?: balancesWhereInput
    /**
     * Limit how many balances to update.
     */
    limit?: number
  }

  /**
   * balances updateManyAndReturn
   */
  export type balancesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the balances
     */
    select?: balancesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the balances
     */
    omit?: balancesOmit<ExtArgs> | null
    /**
     * The data used to update balances.
     */
    data: XOR<balancesUpdateManyMutationInput, balancesUncheckedUpdateManyInput>
    /**
     * Filter which balances to update
     */
    where?: balancesWhereInput
    /**
     * Limit how many balances to update.
     */
    limit?: number
  }

  /**
   * balances upsert
   */
  export type balancesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the balances
     */
    select?: balancesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the balances
     */
    omit?: balancesOmit<ExtArgs> | null
    /**
     * The filter to search for the balances to update in case it exists.
     */
    where: balancesWhereUniqueInput
    /**
     * In case the balances found by the `where` argument doesn't exist, create a new balances with this data.
     */
    create: XOR<balancesCreateInput, balancesUncheckedCreateInput>
    /**
     * In case the balances was found with the provided `where` argument, update it with this data.
     */
    update: XOR<balancesUpdateInput, balancesUncheckedUpdateInput>
  }

  /**
   * balances delete
   */
  export type balancesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the balances
     */
    select?: balancesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the balances
     */
    omit?: balancesOmit<ExtArgs> | null
    /**
     * Filter which balances to delete.
     */
    where: balancesWhereUniqueInput
  }

  /**
   * balances deleteMany
   */
  export type balancesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which balances to delete
     */
    where?: balancesWhereInput
    /**
     * Limit how many balances to delete.
     */
    limit?: number
  }

  /**
   * balances without action
   */
  export type balancesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the balances
     */
    select?: balancesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the balances
     */
    omit?: balancesOmit<ExtArgs> | null
  }


  /**
   * Model buy_sell_order_response
   */

  export type AggregateBuy_sell_order_response = {
    _count: Buy_sell_order_responseCountAggregateOutputType | null
    _avg: Buy_sell_order_responseAvgAggregateOutputType | null
    _sum: Buy_sell_order_responseSumAggregateOutputType | null
    _min: Buy_sell_order_responseMinAggregateOutputType | null
    _max: Buy_sell_order_responseMaxAggregateOutputType | null
  }

  export type Buy_sell_order_responseAvgAggregateOutputType = {
    id: number | null
  }

  export type Buy_sell_order_responseSumAggregateOutputType = {
    id: number | null
  }

  export type Buy_sell_order_responseMinAggregateOutputType = {
    id: number | null
    order_id: string | null
    api_order_id: string | null
    response: string | null
  }

  export type Buy_sell_order_responseMaxAggregateOutputType = {
    id: number | null
    order_id: string | null
    api_order_id: string | null
    response: string | null
  }

  export type Buy_sell_order_responseCountAggregateOutputType = {
    id: number
    order_id: number
    api_order_id: number
    response: number
    _all: number
  }


  export type Buy_sell_order_responseAvgAggregateInputType = {
    id?: true
  }

  export type Buy_sell_order_responseSumAggregateInputType = {
    id?: true
  }

  export type Buy_sell_order_responseMinAggregateInputType = {
    id?: true
    order_id?: true
    api_order_id?: true
    response?: true
  }

  export type Buy_sell_order_responseMaxAggregateInputType = {
    id?: true
    order_id?: true
    api_order_id?: true
    response?: true
  }

  export type Buy_sell_order_responseCountAggregateInputType = {
    id?: true
    order_id?: true
    api_order_id?: true
    response?: true
    _all?: true
  }

  export type Buy_sell_order_responseAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which buy_sell_order_response to aggregate.
     */
    where?: buy_sell_order_responseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of buy_sell_order_responses to fetch.
     */
    orderBy?: buy_sell_order_responseOrderByWithRelationInput | buy_sell_order_responseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: buy_sell_order_responseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` buy_sell_order_responses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` buy_sell_order_responses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned buy_sell_order_responses
    **/
    _count?: true | Buy_sell_order_responseCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Buy_sell_order_responseAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Buy_sell_order_responseSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Buy_sell_order_responseMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Buy_sell_order_responseMaxAggregateInputType
  }

  export type GetBuy_sell_order_responseAggregateType<T extends Buy_sell_order_responseAggregateArgs> = {
        [P in keyof T & keyof AggregateBuy_sell_order_response]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBuy_sell_order_response[P]>
      : GetScalarType<T[P], AggregateBuy_sell_order_response[P]>
  }




  export type buy_sell_order_responseGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: buy_sell_order_responseWhereInput
    orderBy?: buy_sell_order_responseOrderByWithAggregationInput | buy_sell_order_responseOrderByWithAggregationInput[]
    by: Buy_sell_order_responseScalarFieldEnum[] | Buy_sell_order_responseScalarFieldEnum
    having?: buy_sell_order_responseScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Buy_sell_order_responseCountAggregateInputType | true
    _avg?: Buy_sell_order_responseAvgAggregateInputType
    _sum?: Buy_sell_order_responseSumAggregateInputType
    _min?: Buy_sell_order_responseMinAggregateInputType
    _max?: Buy_sell_order_responseMaxAggregateInputType
  }

  export type Buy_sell_order_responseGroupByOutputType = {
    id: number
    order_id: string
    api_order_id: string
    response: string | null
    _count: Buy_sell_order_responseCountAggregateOutputType | null
    _avg: Buy_sell_order_responseAvgAggregateOutputType | null
    _sum: Buy_sell_order_responseSumAggregateOutputType | null
    _min: Buy_sell_order_responseMinAggregateOutputType | null
    _max: Buy_sell_order_responseMaxAggregateOutputType | null
  }

  type GetBuy_sell_order_responseGroupByPayload<T extends buy_sell_order_responseGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Buy_sell_order_responseGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Buy_sell_order_responseGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Buy_sell_order_responseGroupByOutputType[P]>
            : GetScalarType<T[P], Buy_sell_order_responseGroupByOutputType[P]>
        }
      >
    >


  export type buy_sell_order_responseSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    order_id?: boolean
    api_order_id?: boolean
    response?: boolean
  }, ExtArgs["result"]["buy_sell_order_response"]>

  export type buy_sell_order_responseSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    order_id?: boolean
    api_order_id?: boolean
    response?: boolean
  }, ExtArgs["result"]["buy_sell_order_response"]>

  export type buy_sell_order_responseSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    order_id?: boolean
    api_order_id?: boolean
    response?: boolean
  }, ExtArgs["result"]["buy_sell_order_response"]>

  export type buy_sell_order_responseSelectScalar = {
    id?: boolean
    order_id?: boolean
    api_order_id?: boolean
    response?: boolean
  }

  export type buy_sell_order_responseOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "order_id" | "api_order_id" | "response", ExtArgs["result"]["buy_sell_order_response"]>

  export type $buy_sell_order_responsePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "buy_sell_order_response"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      order_id: string
      api_order_id: string
      response: string | null
    }, ExtArgs["result"]["buy_sell_order_response"]>
    composites: {}
  }

  type buy_sell_order_responseGetPayload<S extends boolean | null | undefined | buy_sell_order_responseDefaultArgs> = $Result.GetResult<Prisma.$buy_sell_order_responsePayload, S>

  type buy_sell_order_responseCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<buy_sell_order_responseFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Buy_sell_order_responseCountAggregateInputType | true
    }

  export interface buy_sell_order_responseDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['buy_sell_order_response'], meta: { name: 'buy_sell_order_response' } }
    /**
     * Find zero or one Buy_sell_order_response that matches the filter.
     * @param {buy_sell_order_responseFindUniqueArgs} args - Arguments to find a Buy_sell_order_response
     * @example
     * // Get one Buy_sell_order_response
     * const buy_sell_order_response = await prisma.buy_sell_order_response.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends buy_sell_order_responseFindUniqueArgs>(args: SelectSubset<T, buy_sell_order_responseFindUniqueArgs<ExtArgs>>): Prisma__buy_sell_order_responseClient<$Result.GetResult<Prisma.$buy_sell_order_responsePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Buy_sell_order_response that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {buy_sell_order_responseFindUniqueOrThrowArgs} args - Arguments to find a Buy_sell_order_response
     * @example
     * // Get one Buy_sell_order_response
     * const buy_sell_order_response = await prisma.buy_sell_order_response.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends buy_sell_order_responseFindUniqueOrThrowArgs>(args: SelectSubset<T, buy_sell_order_responseFindUniqueOrThrowArgs<ExtArgs>>): Prisma__buy_sell_order_responseClient<$Result.GetResult<Prisma.$buy_sell_order_responsePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Buy_sell_order_response that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_order_responseFindFirstArgs} args - Arguments to find a Buy_sell_order_response
     * @example
     * // Get one Buy_sell_order_response
     * const buy_sell_order_response = await prisma.buy_sell_order_response.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends buy_sell_order_responseFindFirstArgs>(args?: SelectSubset<T, buy_sell_order_responseFindFirstArgs<ExtArgs>>): Prisma__buy_sell_order_responseClient<$Result.GetResult<Prisma.$buy_sell_order_responsePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Buy_sell_order_response that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_order_responseFindFirstOrThrowArgs} args - Arguments to find a Buy_sell_order_response
     * @example
     * // Get one Buy_sell_order_response
     * const buy_sell_order_response = await prisma.buy_sell_order_response.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends buy_sell_order_responseFindFirstOrThrowArgs>(args?: SelectSubset<T, buy_sell_order_responseFindFirstOrThrowArgs<ExtArgs>>): Prisma__buy_sell_order_responseClient<$Result.GetResult<Prisma.$buy_sell_order_responsePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Buy_sell_order_responses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_order_responseFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Buy_sell_order_responses
     * const buy_sell_order_responses = await prisma.buy_sell_order_response.findMany()
     * 
     * // Get first 10 Buy_sell_order_responses
     * const buy_sell_order_responses = await prisma.buy_sell_order_response.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const buy_sell_order_responseWithIdOnly = await prisma.buy_sell_order_response.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends buy_sell_order_responseFindManyArgs>(args?: SelectSubset<T, buy_sell_order_responseFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$buy_sell_order_responsePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Buy_sell_order_response.
     * @param {buy_sell_order_responseCreateArgs} args - Arguments to create a Buy_sell_order_response.
     * @example
     * // Create one Buy_sell_order_response
     * const Buy_sell_order_response = await prisma.buy_sell_order_response.create({
     *   data: {
     *     // ... data to create a Buy_sell_order_response
     *   }
     * })
     * 
     */
    create<T extends buy_sell_order_responseCreateArgs>(args: SelectSubset<T, buy_sell_order_responseCreateArgs<ExtArgs>>): Prisma__buy_sell_order_responseClient<$Result.GetResult<Prisma.$buy_sell_order_responsePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Buy_sell_order_responses.
     * @param {buy_sell_order_responseCreateManyArgs} args - Arguments to create many Buy_sell_order_responses.
     * @example
     * // Create many Buy_sell_order_responses
     * const buy_sell_order_response = await prisma.buy_sell_order_response.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends buy_sell_order_responseCreateManyArgs>(args?: SelectSubset<T, buy_sell_order_responseCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Buy_sell_order_responses and returns the data saved in the database.
     * @param {buy_sell_order_responseCreateManyAndReturnArgs} args - Arguments to create many Buy_sell_order_responses.
     * @example
     * // Create many Buy_sell_order_responses
     * const buy_sell_order_response = await prisma.buy_sell_order_response.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Buy_sell_order_responses and only return the `id`
     * const buy_sell_order_responseWithIdOnly = await prisma.buy_sell_order_response.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends buy_sell_order_responseCreateManyAndReturnArgs>(args?: SelectSubset<T, buy_sell_order_responseCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$buy_sell_order_responsePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Buy_sell_order_response.
     * @param {buy_sell_order_responseDeleteArgs} args - Arguments to delete one Buy_sell_order_response.
     * @example
     * // Delete one Buy_sell_order_response
     * const Buy_sell_order_response = await prisma.buy_sell_order_response.delete({
     *   where: {
     *     // ... filter to delete one Buy_sell_order_response
     *   }
     * })
     * 
     */
    delete<T extends buy_sell_order_responseDeleteArgs>(args: SelectSubset<T, buy_sell_order_responseDeleteArgs<ExtArgs>>): Prisma__buy_sell_order_responseClient<$Result.GetResult<Prisma.$buy_sell_order_responsePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Buy_sell_order_response.
     * @param {buy_sell_order_responseUpdateArgs} args - Arguments to update one Buy_sell_order_response.
     * @example
     * // Update one Buy_sell_order_response
     * const buy_sell_order_response = await prisma.buy_sell_order_response.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends buy_sell_order_responseUpdateArgs>(args: SelectSubset<T, buy_sell_order_responseUpdateArgs<ExtArgs>>): Prisma__buy_sell_order_responseClient<$Result.GetResult<Prisma.$buy_sell_order_responsePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Buy_sell_order_responses.
     * @param {buy_sell_order_responseDeleteManyArgs} args - Arguments to filter Buy_sell_order_responses to delete.
     * @example
     * // Delete a few Buy_sell_order_responses
     * const { count } = await prisma.buy_sell_order_response.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends buy_sell_order_responseDeleteManyArgs>(args?: SelectSubset<T, buy_sell_order_responseDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Buy_sell_order_responses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_order_responseUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Buy_sell_order_responses
     * const buy_sell_order_response = await prisma.buy_sell_order_response.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends buy_sell_order_responseUpdateManyArgs>(args: SelectSubset<T, buy_sell_order_responseUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Buy_sell_order_responses and returns the data updated in the database.
     * @param {buy_sell_order_responseUpdateManyAndReturnArgs} args - Arguments to update many Buy_sell_order_responses.
     * @example
     * // Update many Buy_sell_order_responses
     * const buy_sell_order_response = await prisma.buy_sell_order_response.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Buy_sell_order_responses and only return the `id`
     * const buy_sell_order_responseWithIdOnly = await prisma.buy_sell_order_response.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends buy_sell_order_responseUpdateManyAndReturnArgs>(args: SelectSubset<T, buy_sell_order_responseUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$buy_sell_order_responsePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Buy_sell_order_response.
     * @param {buy_sell_order_responseUpsertArgs} args - Arguments to update or create a Buy_sell_order_response.
     * @example
     * // Update or create a Buy_sell_order_response
     * const buy_sell_order_response = await prisma.buy_sell_order_response.upsert({
     *   create: {
     *     // ... data to create a Buy_sell_order_response
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Buy_sell_order_response we want to update
     *   }
     * })
     */
    upsert<T extends buy_sell_order_responseUpsertArgs>(args: SelectSubset<T, buy_sell_order_responseUpsertArgs<ExtArgs>>): Prisma__buy_sell_order_responseClient<$Result.GetResult<Prisma.$buy_sell_order_responsePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Buy_sell_order_responses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_order_responseCountArgs} args - Arguments to filter Buy_sell_order_responses to count.
     * @example
     * // Count the number of Buy_sell_order_responses
     * const count = await prisma.buy_sell_order_response.count({
     *   where: {
     *     // ... the filter for the Buy_sell_order_responses we want to count
     *   }
     * })
    **/
    count<T extends buy_sell_order_responseCountArgs>(
      args?: Subset<T, buy_sell_order_responseCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Buy_sell_order_responseCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Buy_sell_order_response.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Buy_sell_order_responseAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Buy_sell_order_responseAggregateArgs>(args: Subset<T, Buy_sell_order_responseAggregateArgs>): Prisma.PrismaPromise<GetBuy_sell_order_responseAggregateType<T>>

    /**
     * Group by Buy_sell_order_response.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_order_responseGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends buy_sell_order_responseGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: buy_sell_order_responseGroupByArgs['orderBy'] }
        : { orderBy?: buy_sell_order_responseGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, buy_sell_order_responseGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBuy_sell_order_responseGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the buy_sell_order_response model
   */
  readonly fields: buy_sell_order_responseFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for buy_sell_order_response.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__buy_sell_order_responseClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the buy_sell_order_response model
   */
  interface buy_sell_order_responseFieldRefs {
    readonly id: FieldRef<"buy_sell_order_response", 'Int'>
    readonly order_id: FieldRef<"buy_sell_order_response", 'String'>
    readonly api_order_id: FieldRef<"buy_sell_order_response", 'String'>
    readonly response: FieldRef<"buy_sell_order_response", 'String'>
  }
    

  // Custom InputTypes
  /**
   * buy_sell_order_response findUnique
   */
  export type buy_sell_order_responseFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_order_response
     */
    select?: buy_sell_order_responseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_order_response
     */
    omit?: buy_sell_order_responseOmit<ExtArgs> | null
    /**
     * Filter, which buy_sell_order_response to fetch.
     */
    where: buy_sell_order_responseWhereUniqueInput
  }

  /**
   * buy_sell_order_response findUniqueOrThrow
   */
  export type buy_sell_order_responseFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_order_response
     */
    select?: buy_sell_order_responseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_order_response
     */
    omit?: buy_sell_order_responseOmit<ExtArgs> | null
    /**
     * Filter, which buy_sell_order_response to fetch.
     */
    where: buy_sell_order_responseWhereUniqueInput
  }

  /**
   * buy_sell_order_response findFirst
   */
  export type buy_sell_order_responseFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_order_response
     */
    select?: buy_sell_order_responseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_order_response
     */
    omit?: buy_sell_order_responseOmit<ExtArgs> | null
    /**
     * Filter, which buy_sell_order_response to fetch.
     */
    where?: buy_sell_order_responseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of buy_sell_order_responses to fetch.
     */
    orderBy?: buy_sell_order_responseOrderByWithRelationInput | buy_sell_order_responseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for buy_sell_order_responses.
     */
    cursor?: buy_sell_order_responseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` buy_sell_order_responses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` buy_sell_order_responses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of buy_sell_order_responses.
     */
    distinct?: Buy_sell_order_responseScalarFieldEnum | Buy_sell_order_responseScalarFieldEnum[]
  }

  /**
   * buy_sell_order_response findFirstOrThrow
   */
  export type buy_sell_order_responseFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_order_response
     */
    select?: buy_sell_order_responseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_order_response
     */
    omit?: buy_sell_order_responseOmit<ExtArgs> | null
    /**
     * Filter, which buy_sell_order_response to fetch.
     */
    where?: buy_sell_order_responseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of buy_sell_order_responses to fetch.
     */
    orderBy?: buy_sell_order_responseOrderByWithRelationInput | buy_sell_order_responseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for buy_sell_order_responses.
     */
    cursor?: buy_sell_order_responseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` buy_sell_order_responses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` buy_sell_order_responses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of buy_sell_order_responses.
     */
    distinct?: Buy_sell_order_responseScalarFieldEnum | Buy_sell_order_responseScalarFieldEnum[]
  }

  /**
   * buy_sell_order_response findMany
   */
  export type buy_sell_order_responseFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_order_response
     */
    select?: buy_sell_order_responseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_order_response
     */
    omit?: buy_sell_order_responseOmit<ExtArgs> | null
    /**
     * Filter, which buy_sell_order_responses to fetch.
     */
    where?: buy_sell_order_responseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of buy_sell_order_responses to fetch.
     */
    orderBy?: buy_sell_order_responseOrderByWithRelationInput | buy_sell_order_responseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing buy_sell_order_responses.
     */
    cursor?: buy_sell_order_responseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` buy_sell_order_responses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` buy_sell_order_responses.
     */
    skip?: number
    distinct?: Buy_sell_order_responseScalarFieldEnum | Buy_sell_order_responseScalarFieldEnum[]
  }

  /**
   * buy_sell_order_response create
   */
  export type buy_sell_order_responseCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_order_response
     */
    select?: buy_sell_order_responseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_order_response
     */
    omit?: buy_sell_order_responseOmit<ExtArgs> | null
    /**
     * The data needed to create a buy_sell_order_response.
     */
    data: XOR<buy_sell_order_responseCreateInput, buy_sell_order_responseUncheckedCreateInput>
  }

  /**
   * buy_sell_order_response createMany
   */
  export type buy_sell_order_responseCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many buy_sell_order_responses.
     */
    data: buy_sell_order_responseCreateManyInput | buy_sell_order_responseCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * buy_sell_order_response createManyAndReturn
   */
  export type buy_sell_order_responseCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_order_response
     */
    select?: buy_sell_order_responseSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_order_response
     */
    omit?: buy_sell_order_responseOmit<ExtArgs> | null
    /**
     * The data used to create many buy_sell_order_responses.
     */
    data: buy_sell_order_responseCreateManyInput | buy_sell_order_responseCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * buy_sell_order_response update
   */
  export type buy_sell_order_responseUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_order_response
     */
    select?: buy_sell_order_responseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_order_response
     */
    omit?: buy_sell_order_responseOmit<ExtArgs> | null
    /**
     * The data needed to update a buy_sell_order_response.
     */
    data: XOR<buy_sell_order_responseUpdateInput, buy_sell_order_responseUncheckedUpdateInput>
    /**
     * Choose, which buy_sell_order_response to update.
     */
    where: buy_sell_order_responseWhereUniqueInput
  }

  /**
   * buy_sell_order_response updateMany
   */
  export type buy_sell_order_responseUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update buy_sell_order_responses.
     */
    data: XOR<buy_sell_order_responseUpdateManyMutationInput, buy_sell_order_responseUncheckedUpdateManyInput>
    /**
     * Filter which buy_sell_order_responses to update
     */
    where?: buy_sell_order_responseWhereInput
    /**
     * Limit how many buy_sell_order_responses to update.
     */
    limit?: number
  }

  /**
   * buy_sell_order_response updateManyAndReturn
   */
  export type buy_sell_order_responseUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_order_response
     */
    select?: buy_sell_order_responseSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_order_response
     */
    omit?: buy_sell_order_responseOmit<ExtArgs> | null
    /**
     * The data used to update buy_sell_order_responses.
     */
    data: XOR<buy_sell_order_responseUpdateManyMutationInput, buy_sell_order_responseUncheckedUpdateManyInput>
    /**
     * Filter which buy_sell_order_responses to update
     */
    where?: buy_sell_order_responseWhereInput
    /**
     * Limit how many buy_sell_order_responses to update.
     */
    limit?: number
  }

  /**
   * buy_sell_order_response upsert
   */
  export type buy_sell_order_responseUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_order_response
     */
    select?: buy_sell_order_responseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_order_response
     */
    omit?: buy_sell_order_responseOmit<ExtArgs> | null
    /**
     * The filter to search for the buy_sell_order_response to update in case it exists.
     */
    where: buy_sell_order_responseWhereUniqueInput
    /**
     * In case the buy_sell_order_response found by the `where` argument doesn't exist, create a new buy_sell_order_response with this data.
     */
    create: XOR<buy_sell_order_responseCreateInput, buy_sell_order_responseUncheckedCreateInput>
    /**
     * In case the buy_sell_order_response was found with the provided `where` argument, update it with this data.
     */
    update: XOR<buy_sell_order_responseUpdateInput, buy_sell_order_responseUncheckedUpdateInput>
  }

  /**
   * buy_sell_order_response delete
   */
  export type buy_sell_order_responseDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_order_response
     */
    select?: buy_sell_order_responseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_order_response
     */
    omit?: buy_sell_order_responseOmit<ExtArgs> | null
    /**
     * Filter which buy_sell_order_response to delete.
     */
    where: buy_sell_order_responseWhereUniqueInput
  }

  /**
   * buy_sell_order_response deleteMany
   */
  export type buy_sell_order_responseDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which buy_sell_order_responses to delete
     */
    where?: buy_sell_order_responseWhereInput
    /**
     * Limit how many buy_sell_order_responses to delete.
     */
    limit?: number
  }

  /**
   * buy_sell_order_response without action
   */
  export type buy_sell_order_responseDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_order_response
     */
    select?: buy_sell_order_responseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_order_response
     */
    omit?: buy_sell_order_responseOmit<ExtArgs> | null
  }


  /**
   * Model buy_sell_pro_in_order
   */

  export type AggregateBuy_sell_pro_in_order = {
    _count: Buy_sell_pro_in_orderCountAggregateOutputType | null
    _avg: Buy_sell_pro_in_orderAvgAggregateOutputType | null
    _sum: Buy_sell_pro_in_orderSumAggregateOutputType | null
    _min: Buy_sell_pro_in_orderMinAggregateOutputType | null
    _max: Buy_sell_pro_in_orderMaxAggregateOutputType | null
  }

  export type Buy_sell_pro_in_orderAvgAggregateOutputType = {
    id: number | null
    base_quantity: Decimal | null
    quote_quantity: Decimal | null
    executed_base_quantity: Decimal | null
    executed_quote_quantity: Decimal | null
    order_price: Decimal | null
    executed_base_after_fees: Decimal | null
    executed_quote_after_fees: Decimal | null
    trade_id: number | null
    api_id: number | null
    date_time: number | null
    buy_sell_fees: Decimal | null
    stop_limit_price: Decimal | null
  }

  export type Buy_sell_pro_in_orderSumAggregateOutputType = {
    id: number | null
    base_quantity: Decimal | null
    quote_quantity: Decimal | null
    executed_base_quantity: Decimal | null
    executed_quote_quantity: Decimal | null
    order_price: Decimal | null
    executed_base_after_fees: Decimal | null
    executed_quote_after_fees: Decimal | null
    trade_id: bigint | null
    api_id: bigint | null
    date_time: bigint | null
    buy_sell_fees: Decimal | null
    stop_limit_price: Decimal | null
  }

  export type Buy_sell_pro_in_orderMinAggregateOutputType = {
    id: number | null
    user_id: string | null
    pair_id: string | null
    type: $Enums.order_side | null
    base_quantity: Decimal | null
    quote_quantity: Decimal | null
    executed_base_quantity: Decimal | null
    executed_quote_quantity: Decimal | null
    order_price: Decimal | null
    executed_base_after_fees: Decimal | null
    executed_quote_after_fees: Decimal | null
    order_id: string | null
    api_order_id: string | null
    order_type: $Enums.order_type_enum | null
    status: string | null
    trade_id: bigint | null
    api_id: bigint | null
    date_time: bigint | null
    buy_sell_fees: Decimal | null
    stop_limit_price: Decimal | null
    api: string | null
    device: string | null
  }

  export type Buy_sell_pro_in_orderMaxAggregateOutputType = {
    id: number | null
    user_id: string | null
    pair_id: string | null
    type: $Enums.order_side | null
    base_quantity: Decimal | null
    quote_quantity: Decimal | null
    executed_base_quantity: Decimal | null
    executed_quote_quantity: Decimal | null
    order_price: Decimal | null
    executed_base_after_fees: Decimal | null
    executed_quote_after_fees: Decimal | null
    order_id: string | null
    api_order_id: string | null
    order_type: $Enums.order_type_enum | null
    status: string | null
    trade_id: bigint | null
    api_id: bigint | null
    date_time: bigint | null
    buy_sell_fees: Decimal | null
    stop_limit_price: Decimal | null
    api: string | null
    device: string | null
  }

  export type Buy_sell_pro_in_orderCountAggregateOutputType = {
    id: number
    user_id: number
    pair_id: number
    type: number
    base_quantity: number
    quote_quantity: number
    executed_base_quantity: number
    executed_quote_quantity: number
    order_price: number
    executed_base_after_fees: number
    executed_quote_after_fees: number
    order_id: number
    api_order_id: number
    order_type: number
    status: number
    trade_id: number
    api_id: number
    date_time: number
    buy_sell_fees: number
    stop_limit_price: number
    api: number
    device: number
    _all: number
  }


  export type Buy_sell_pro_in_orderAvgAggregateInputType = {
    id?: true
    base_quantity?: true
    quote_quantity?: true
    executed_base_quantity?: true
    executed_quote_quantity?: true
    order_price?: true
    executed_base_after_fees?: true
    executed_quote_after_fees?: true
    trade_id?: true
    api_id?: true
    date_time?: true
    buy_sell_fees?: true
    stop_limit_price?: true
  }

  export type Buy_sell_pro_in_orderSumAggregateInputType = {
    id?: true
    base_quantity?: true
    quote_quantity?: true
    executed_base_quantity?: true
    executed_quote_quantity?: true
    order_price?: true
    executed_base_after_fees?: true
    executed_quote_after_fees?: true
    trade_id?: true
    api_id?: true
    date_time?: true
    buy_sell_fees?: true
    stop_limit_price?: true
  }

  export type Buy_sell_pro_in_orderMinAggregateInputType = {
    id?: true
    user_id?: true
    pair_id?: true
    type?: true
    base_quantity?: true
    quote_quantity?: true
    executed_base_quantity?: true
    executed_quote_quantity?: true
    order_price?: true
    executed_base_after_fees?: true
    executed_quote_after_fees?: true
    order_id?: true
    api_order_id?: true
    order_type?: true
    status?: true
    trade_id?: true
    api_id?: true
    date_time?: true
    buy_sell_fees?: true
    stop_limit_price?: true
    api?: true
    device?: true
  }

  export type Buy_sell_pro_in_orderMaxAggregateInputType = {
    id?: true
    user_id?: true
    pair_id?: true
    type?: true
    base_quantity?: true
    quote_quantity?: true
    executed_base_quantity?: true
    executed_quote_quantity?: true
    order_price?: true
    executed_base_after_fees?: true
    executed_quote_after_fees?: true
    order_id?: true
    api_order_id?: true
    order_type?: true
    status?: true
    trade_id?: true
    api_id?: true
    date_time?: true
    buy_sell_fees?: true
    stop_limit_price?: true
    api?: true
    device?: true
  }

  export type Buy_sell_pro_in_orderCountAggregateInputType = {
    id?: true
    user_id?: true
    pair_id?: true
    type?: true
    base_quantity?: true
    quote_quantity?: true
    executed_base_quantity?: true
    executed_quote_quantity?: true
    order_price?: true
    executed_base_after_fees?: true
    executed_quote_after_fees?: true
    order_id?: true
    api_order_id?: true
    order_type?: true
    status?: true
    trade_id?: true
    api_id?: true
    date_time?: true
    buy_sell_fees?: true
    stop_limit_price?: true
    api?: true
    device?: true
    _all?: true
  }

  export type Buy_sell_pro_in_orderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which buy_sell_pro_in_order to aggregate.
     */
    where?: buy_sell_pro_in_orderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of buy_sell_pro_in_orders to fetch.
     */
    orderBy?: buy_sell_pro_in_orderOrderByWithRelationInput | buy_sell_pro_in_orderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: buy_sell_pro_in_orderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` buy_sell_pro_in_orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` buy_sell_pro_in_orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned buy_sell_pro_in_orders
    **/
    _count?: true | Buy_sell_pro_in_orderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Buy_sell_pro_in_orderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Buy_sell_pro_in_orderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Buy_sell_pro_in_orderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Buy_sell_pro_in_orderMaxAggregateInputType
  }

  export type GetBuy_sell_pro_in_orderAggregateType<T extends Buy_sell_pro_in_orderAggregateArgs> = {
        [P in keyof T & keyof AggregateBuy_sell_pro_in_order]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBuy_sell_pro_in_order[P]>
      : GetScalarType<T[P], AggregateBuy_sell_pro_in_order[P]>
  }




  export type buy_sell_pro_in_orderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: buy_sell_pro_in_orderWhereInput
    orderBy?: buy_sell_pro_in_orderOrderByWithAggregationInput | buy_sell_pro_in_orderOrderByWithAggregationInput[]
    by: Buy_sell_pro_in_orderScalarFieldEnum[] | Buy_sell_pro_in_orderScalarFieldEnum
    having?: buy_sell_pro_in_orderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Buy_sell_pro_in_orderCountAggregateInputType | true
    _avg?: Buy_sell_pro_in_orderAvgAggregateInputType
    _sum?: Buy_sell_pro_in_orderSumAggregateInputType
    _min?: Buy_sell_pro_in_orderMinAggregateInputType
    _max?: Buy_sell_pro_in_orderMaxAggregateInputType
  }

  export type Buy_sell_pro_in_orderGroupByOutputType = {
    id: number
    user_id: string
    pair_id: string
    type: $Enums.order_side
    base_quantity: Decimal
    quote_quantity: Decimal
    executed_base_quantity: Decimal
    executed_quote_quantity: Decimal
    order_price: Decimal
    executed_base_after_fees: Decimal
    executed_quote_after_fees: Decimal
    order_id: string
    api_order_id: string
    order_type: $Enums.order_type_enum
    status: string
    trade_id: bigint
    api_id: bigint
    date_time: bigint | null
    buy_sell_fees: Decimal
    stop_limit_price: Decimal
    api: string
    device: string
    _count: Buy_sell_pro_in_orderCountAggregateOutputType | null
    _avg: Buy_sell_pro_in_orderAvgAggregateOutputType | null
    _sum: Buy_sell_pro_in_orderSumAggregateOutputType | null
    _min: Buy_sell_pro_in_orderMinAggregateOutputType | null
    _max: Buy_sell_pro_in_orderMaxAggregateOutputType | null
  }

  type GetBuy_sell_pro_in_orderGroupByPayload<T extends buy_sell_pro_in_orderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Buy_sell_pro_in_orderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Buy_sell_pro_in_orderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Buy_sell_pro_in_orderGroupByOutputType[P]>
            : GetScalarType<T[P], Buy_sell_pro_in_orderGroupByOutputType[P]>
        }
      >
    >


  export type buy_sell_pro_in_orderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    pair_id?: boolean
    type?: boolean
    base_quantity?: boolean
    quote_quantity?: boolean
    executed_base_quantity?: boolean
    executed_quote_quantity?: boolean
    order_price?: boolean
    executed_base_after_fees?: boolean
    executed_quote_after_fees?: boolean
    order_id?: boolean
    api_order_id?: boolean
    order_type?: boolean
    status?: boolean
    trade_id?: boolean
    api_id?: boolean
    date_time?: boolean
    buy_sell_fees?: boolean
    stop_limit_price?: boolean
    api?: boolean
    device?: boolean
  }, ExtArgs["result"]["buy_sell_pro_in_order"]>

  export type buy_sell_pro_in_orderSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    pair_id?: boolean
    type?: boolean
    base_quantity?: boolean
    quote_quantity?: boolean
    executed_base_quantity?: boolean
    executed_quote_quantity?: boolean
    order_price?: boolean
    executed_base_after_fees?: boolean
    executed_quote_after_fees?: boolean
    order_id?: boolean
    api_order_id?: boolean
    order_type?: boolean
    status?: boolean
    trade_id?: boolean
    api_id?: boolean
    date_time?: boolean
    buy_sell_fees?: boolean
    stop_limit_price?: boolean
    api?: boolean
    device?: boolean
  }, ExtArgs["result"]["buy_sell_pro_in_order"]>

  export type buy_sell_pro_in_orderSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    pair_id?: boolean
    type?: boolean
    base_quantity?: boolean
    quote_quantity?: boolean
    executed_base_quantity?: boolean
    executed_quote_quantity?: boolean
    order_price?: boolean
    executed_base_after_fees?: boolean
    executed_quote_after_fees?: boolean
    order_id?: boolean
    api_order_id?: boolean
    order_type?: boolean
    status?: boolean
    trade_id?: boolean
    api_id?: boolean
    date_time?: boolean
    buy_sell_fees?: boolean
    stop_limit_price?: boolean
    api?: boolean
    device?: boolean
  }, ExtArgs["result"]["buy_sell_pro_in_order"]>

  export type buy_sell_pro_in_orderSelectScalar = {
    id?: boolean
    user_id?: boolean
    pair_id?: boolean
    type?: boolean
    base_quantity?: boolean
    quote_quantity?: boolean
    executed_base_quantity?: boolean
    executed_quote_quantity?: boolean
    order_price?: boolean
    executed_base_after_fees?: boolean
    executed_quote_after_fees?: boolean
    order_id?: boolean
    api_order_id?: boolean
    order_type?: boolean
    status?: boolean
    trade_id?: boolean
    api_id?: boolean
    date_time?: boolean
    buy_sell_fees?: boolean
    stop_limit_price?: boolean
    api?: boolean
    device?: boolean
  }

  export type buy_sell_pro_in_orderOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "pair_id" | "type" | "base_quantity" | "quote_quantity" | "executed_base_quantity" | "executed_quote_quantity" | "order_price" | "executed_base_after_fees" | "executed_quote_after_fees" | "order_id" | "api_order_id" | "order_type" | "status" | "trade_id" | "api_id" | "date_time" | "buy_sell_fees" | "stop_limit_price" | "api" | "device", ExtArgs["result"]["buy_sell_pro_in_order"]>

  export type $buy_sell_pro_in_orderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "buy_sell_pro_in_order"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      user_id: string
      pair_id: string
      type: $Enums.order_side
      base_quantity: Prisma.Decimal
      quote_quantity: Prisma.Decimal
      executed_base_quantity: Prisma.Decimal
      executed_quote_quantity: Prisma.Decimal
      order_price: Prisma.Decimal
      executed_base_after_fees: Prisma.Decimal
      executed_quote_after_fees: Prisma.Decimal
      order_id: string
      api_order_id: string
      order_type: $Enums.order_type_enum
      status: string
      trade_id: bigint
      api_id: bigint
      date_time: bigint | null
      buy_sell_fees: Prisma.Decimal
      stop_limit_price: Prisma.Decimal
      api: string
      device: string
    }, ExtArgs["result"]["buy_sell_pro_in_order"]>
    composites: {}
  }

  type buy_sell_pro_in_orderGetPayload<S extends boolean | null | undefined | buy_sell_pro_in_orderDefaultArgs> = $Result.GetResult<Prisma.$buy_sell_pro_in_orderPayload, S>

  type buy_sell_pro_in_orderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<buy_sell_pro_in_orderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Buy_sell_pro_in_orderCountAggregateInputType | true
    }

  export interface buy_sell_pro_in_orderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['buy_sell_pro_in_order'], meta: { name: 'buy_sell_pro_in_order' } }
    /**
     * Find zero or one Buy_sell_pro_in_order that matches the filter.
     * @param {buy_sell_pro_in_orderFindUniqueArgs} args - Arguments to find a Buy_sell_pro_in_order
     * @example
     * // Get one Buy_sell_pro_in_order
     * const buy_sell_pro_in_order = await prisma.buy_sell_pro_in_order.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends buy_sell_pro_in_orderFindUniqueArgs>(args: SelectSubset<T, buy_sell_pro_in_orderFindUniqueArgs<ExtArgs>>): Prisma__buy_sell_pro_in_orderClient<$Result.GetResult<Prisma.$buy_sell_pro_in_orderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Buy_sell_pro_in_order that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {buy_sell_pro_in_orderFindUniqueOrThrowArgs} args - Arguments to find a Buy_sell_pro_in_order
     * @example
     * // Get one Buy_sell_pro_in_order
     * const buy_sell_pro_in_order = await prisma.buy_sell_pro_in_order.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends buy_sell_pro_in_orderFindUniqueOrThrowArgs>(args: SelectSubset<T, buy_sell_pro_in_orderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__buy_sell_pro_in_orderClient<$Result.GetResult<Prisma.$buy_sell_pro_in_orderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Buy_sell_pro_in_order that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_pro_in_orderFindFirstArgs} args - Arguments to find a Buy_sell_pro_in_order
     * @example
     * // Get one Buy_sell_pro_in_order
     * const buy_sell_pro_in_order = await prisma.buy_sell_pro_in_order.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends buy_sell_pro_in_orderFindFirstArgs>(args?: SelectSubset<T, buy_sell_pro_in_orderFindFirstArgs<ExtArgs>>): Prisma__buy_sell_pro_in_orderClient<$Result.GetResult<Prisma.$buy_sell_pro_in_orderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Buy_sell_pro_in_order that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_pro_in_orderFindFirstOrThrowArgs} args - Arguments to find a Buy_sell_pro_in_order
     * @example
     * // Get one Buy_sell_pro_in_order
     * const buy_sell_pro_in_order = await prisma.buy_sell_pro_in_order.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends buy_sell_pro_in_orderFindFirstOrThrowArgs>(args?: SelectSubset<T, buy_sell_pro_in_orderFindFirstOrThrowArgs<ExtArgs>>): Prisma__buy_sell_pro_in_orderClient<$Result.GetResult<Prisma.$buy_sell_pro_in_orderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Buy_sell_pro_in_orders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_pro_in_orderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Buy_sell_pro_in_orders
     * const buy_sell_pro_in_orders = await prisma.buy_sell_pro_in_order.findMany()
     * 
     * // Get first 10 Buy_sell_pro_in_orders
     * const buy_sell_pro_in_orders = await prisma.buy_sell_pro_in_order.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const buy_sell_pro_in_orderWithIdOnly = await prisma.buy_sell_pro_in_order.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends buy_sell_pro_in_orderFindManyArgs>(args?: SelectSubset<T, buy_sell_pro_in_orderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$buy_sell_pro_in_orderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Buy_sell_pro_in_order.
     * @param {buy_sell_pro_in_orderCreateArgs} args - Arguments to create a Buy_sell_pro_in_order.
     * @example
     * // Create one Buy_sell_pro_in_order
     * const Buy_sell_pro_in_order = await prisma.buy_sell_pro_in_order.create({
     *   data: {
     *     // ... data to create a Buy_sell_pro_in_order
     *   }
     * })
     * 
     */
    create<T extends buy_sell_pro_in_orderCreateArgs>(args: SelectSubset<T, buy_sell_pro_in_orderCreateArgs<ExtArgs>>): Prisma__buy_sell_pro_in_orderClient<$Result.GetResult<Prisma.$buy_sell_pro_in_orderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Buy_sell_pro_in_orders.
     * @param {buy_sell_pro_in_orderCreateManyArgs} args - Arguments to create many Buy_sell_pro_in_orders.
     * @example
     * // Create many Buy_sell_pro_in_orders
     * const buy_sell_pro_in_order = await prisma.buy_sell_pro_in_order.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends buy_sell_pro_in_orderCreateManyArgs>(args?: SelectSubset<T, buy_sell_pro_in_orderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Buy_sell_pro_in_orders and returns the data saved in the database.
     * @param {buy_sell_pro_in_orderCreateManyAndReturnArgs} args - Arguments to create many Buy_sell_pro_in_orders.
     * @example
     * // Create many Buy_sell_pro_in_orders
     * const buy_sell_pro_in_order = await prisma.buy_sell_pro_in_order.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Buy_sell_pro_in_orders and only return the `id`
     * const buy_sell_pro_in_orderWithIdOnly = await prisma.buy_sell_pro_in_order.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends buy_sell_pro_in_orderCreateManyAndReturnArgs>(args?: SelectSubset<T, buy_sell_pro_in_orderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$buy_sell_pro_in_orderPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Buy_sell_pro_in_order.
     * @param {buy_sell_pro_in_orderDeleteArgs} args - Arguments to delete one Buy_sell_pro_in_order.
     * @example
     * // Delete one Buy_sell_pro_in_order
     * const Buy_sell_pro_in_order = await prisma.buy_sell_pro_in_order.delete({
     *   where: {
     *     // ... filter to delete one Buy_sell_pro_in_order
     *   }
     * })
     * 
     */
    delete<T extends buy_sell_pro_in_orderDeleteArgs>(args: SelectSubset<T, buy_sell_pro_in_orderDeleteArgs<ExtArgs>>): Prisma__buy_sell_pro_in_orderClient<$Result.GetResult<Prisma.$buy_sell_pro_in_orderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Buy_sell_pro_in_order.
     * @param {buy_sell_pro_in_orderUpdateArgs} args - Arguments to update one Buy_sell_pro_in_order.
     * @example
     * // Update one Buy_sell_pro_in_order
     * const buy_sell_pro_in_order = await prisma.buy_sell_pro_in_order.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends buy_sell_pro_in_orderUpdateArgs>(args: SelectSubset<T, buy_sell_pro_in_orderUpdateArgs<ExtArgs>>): Prisma__buy_sell_pro_in_orderClient<$Result.GetResult<Prisma.$buy_sell_pro_in_orderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Buy_sell_pro_in_orders.
     * @param {buy_sell_pro_in_orderDeleteManyArgs} args - Arguments to filter Buy_sell_pro_in_orders to delete.
     * @example
     * // Delete a few Buy_sell_pro_in_orders
     * const { count } = await prisma.buy_sell_pro_in_order.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends buy_sell_pro_in_orderDeleteManyArgs>(args?: SelectSubset<T, buy_sell_pro_in_orderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Buy_sell_pro_in_orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_pro_in_orderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Buy_sell_pro_in_orders
     * const buy_sell_pro_in_order = await prisma.buy_sell_pro_in_order.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends buy_sell_pro_in_orderUpdateManyArgs>(args: SelectSubset<T, buy_sell_pro_in_orderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Buy_sell_pro_in_orders and returns the data updated in the database.
     * @param {buy_sell_pro_in_orderUpdateManyAndReturnArgs} args - Arguments to update many Buy_sell_pro_in_orders.
     * @example
     * // Update many Buy_sell_pro_in_orders
     * const buy_sell_pro_in_order = await prisma.buy_sell_pro_in_order.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Buy_sell_pro_in_orders and only return the `id`
     * const buy_sell_pro_in_orderWithIdOnly = await prisma.buy_sell_pro_in_order.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends buy_sell_pro_in_orderUpdateManyAndReturnArgs>(args: SelectSubset<T, buy_sell_pro_in_orderUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$buy_sell_pro_in_orderPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Buy_sell_pro_in_order.
     * @param {buy_sell_pro_in_orderUpsertArgs} args - Arguments to update or create a Buy_sell_pro_in_order.
     * @example
     * // Update or create a Buy_sell_pro_in_order
     * const buy_sell_pro_in_order = await prisma.buy_sell_pro_in_order.upsert({
     *   create: {
     *     // ... data to create a Buy_sell_pro_in_order
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Buy_sell_pro_in_order we want to update
     *   }
     * })
     */
    upsert<T extends buy_sell_pro_in_orderUpsertArgs>(args: SelectSubset<T, buy_sell_pro_in_orderUpsertArgs<ExtArgs>>): Prisma__buy_sell_pro_in_orderClient<$Result.GetResult<Prisma.$buy_sell_pro_in_orderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Buy_sell_pro_in_orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_pro_in_orderCountArgs} args - Arguments to filter Buy_sell_pro_in_orders to count.
     * @example
     * // Count the number of Buy_sell_pro_in_orders
     * const count = await prisma.buy_sell_pro_in_order.count({
     *   where: {
     *     // ... the filter for the Buy_sell_pro_in_orders we want to count
     *   }
     * })
    **/
    count<T extends buy_sell_pro_in_orderCountArgs>(
      args?: Subset<T, buy_sell_pro_in_orderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Buy_sell_pro_in_orderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Buy_sell_pro_in_order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Buy_sell_pro_in_orderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Buy_sell_pro_in_orderAggregateArgs>(args: Subset<T, Buy_sell_pro_in_orderAggregateArgs>): Prisma.PrismaPromise<GetBuy_sell_pro_in_orderAggregateType<T>>

    /**
     * Group by Buy_sell_pro_in_order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_pro_in_orderGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends buy_sell_pro_in_orderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: buy_sell_pro_in_orderGroupByArgs['orderBy'] }
        : { orderBy?: buy_sell_pro_in_orderGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, buy_sell_pro_in_orderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBuy_sell_pro_in_orderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the buy_sell_pro_in_order model
   */
  readonly fields: buy_sell_pro_in_orderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for buy_sell_pro_in_order.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__buy_sell_pro_in_orderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the buy_sell_pro_in_order model
   */
  interface buy_sell_pro_in_orderFieldRefs {
    readonly id: FieldRef<"buy_sell_pro_in_order", 'Int'>
    readonly user_id: FieldRef<"buy_sell_pro_in_order", 'String'>
    readonly pair_id: FieldRef<"buy_sell_pro_in_order", 'String'>
    readonly type: FieldRef<"buy_sell_pro_in_order", 'order_side'>
    readonly base_quantity: FieldRef<"buy_sell_pro_in_order", 'Decimal'>
    readonly quote_quantity: FieldRef<"buy_sell_pro_in_order", 'Decimal'>
    readonly executed_base_quantity: FieldRef<"buy_sell_pro_in_order", 'Decimal'>
    readonly executed_quote_quantity: FieldRef<"buy_sell_pro_in_order", 'Decimal'>
    readonly order_price: FieldRef<"buy_sell_pro_in_order", 'Decimal'>
    readonly executed_base_after_fees: FieldRef<"buy_sell_pro_in_order", 'Decimal'>
    readonly executed_quote_after_fees: FieldRef<"buy_sell_pro_in_order", 'Decimal'>
    readonly order_id: FieldRef<"buy_sell_pro_in_order", 'String'>
    readonly api_order_id: FieldRef<"buy_sell_pro_in_order", 'String'>
    readonly order_type: FieldRef<"buy_sell_pro_in_order", 'order_type_enum'>
    readonly status: FieldRef<"buy_sell_pro_in_order", 'String'>
    readonly trade_id: FieldRef<"buy_sell_pro_in_order", 'BigInt'>
    readonly api_id: FieldRef<"buy_sell_pro_in_order", 'BigInt'>
    readonly date_time: FieldRef<"buy_sell_pro_in_order", 'BigInt'>
    readonly buy_sell_fees: FieldRef<"buy_sell_pro_in_order", 'Decimal'>
    readonly stop_limit_price: FieldRef<"buy_sell_pro_in_order", 'Decimal'>
    readonly api: FieldRef<"buy_sell_pro_in_order", 'String'>
    readonly device: FieldRef<"buy_sell_pro_in_order", 'String'>
  }
    

  // Custom InputTypes
  /**
   * buy_sell_pro_in_order findUnique
   */
  export type buy_sell_pro_in_orderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_in_order
     */
    select?: buy_sell_pro_in_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_in_order
     */
    omit?: buy_sell_pro_in_orderOmit<ExtArgs> | null
    /**
     * Filter, which buy_sell_pro_in_order to fetch.
     */
    where: buy_sell_pro_in_orderWhereUniqueInput
  }

  /**
   * buy_sell_pro_in_order findUniqueOrThrow
   */
  export type buy_sell_pro_in_orderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_in_order
     */
    select?: buy_sell_pro_in_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_in_order
     */
    omit?: buy_sell_pro_in_orderOmit<ExtArgs> | null
    /**
     * Filter, which buy_sell_pro_in_order to fetch.
     */
    where: buy_sell_pro_in_orderWhereUniqueInput
  }

  /**
   * buy_sell_pro_in_order findFirst
   */
  export type buy_sell_pro_in_orderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_in_order
     */
    select?: buy_sell_pro_in_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_in_order
     */
    omit?: buy_sell_pro_in_orderOmit<ExtArgs> | null
    /**
     * Filter, which buy_sell_pro_in_order to fetch.
     */
    where?: buy_sell_pro_in_orderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of buy_sell_pro_in_orders to fetch.
     */
    orderBy?: buy_sell_pro_in_orderOrderByWithRelationInput | buy_sell_pro_in_orderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for buy_sell_pro_in_orders.
     */
    cursor?: buy_sell_pro_in_orderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` buy_sell_pro_in_orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` buy_sell_pro_in_orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of buy_sell_pro_in_orders.
     */
    distinct?: Buy_sell_pro_in_orderScalarFieldEnum | Buy_sell_pro_in_orderScalarFieldEnum[]
  }

  /**
   * buy_sell_pro_in_order findFirstOrThrow
   */
  export type buy_sell_pro_in_orderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_in_order
     */
    select?: buy_sell_pro_in_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_in_order
     */
    omit?: buy_sell_pro_in_orderOmit<ExtArgs> | null
    /**
     * Filter, which buy_sell_pro_in_order to fetch.
     */
    where?: buy_sell_pro_in_orderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of buy_sell_pro_in_orders to fetch.
     */
    orderBy?: buy_sell_pro_in_orderOrderByWithRelationInput | buy_sell_pro_in_orderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for buy_sell_pro_in_orders.
     */
    cursor?: buy_sell_pro_in_orderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` buy_sell_pro_in_orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` buy_sell_pro_in_orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of buy_sell_pro_in_orders.
     */
    distinct?: Buy_sell_pro_in_orderScalarFieldEnum | Buy_sell_pro_in_orderScalarFieldEnum[]
  }

  /**
   * buy_sell_pro_in_order findMany
   */
  export type buy_sell_pro_in_orderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_in_order
     */
    select?: buy_sell_pro_in_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_in_order
     */
    omit?: buy_sell_pro_in_orderOmit<ExtArgs> | null
    /**
     * Filter, which buy_sell_pro_in_orders to fetch.
     */
    where?: buy_sell_pro_in_orderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of buy_sell_pro_in_orders to fetch.
     */
    orderBy?: buy_sell_pro_in_orderOrderByWithRelationInput | buy_sell_pro_in_orderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing buy_sell_pro_in_orders.
     */
    cursor?: buy_sell_pro_in_orderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` buy_sell_pro_in_orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` buy_sell_pro_in_orders.
     */
    skip?: number
    distinct?: Buy_sell_pro_in_orderScalarFieldEnum | Buy_sell_pro_in_orderScalarFieldEnum[]
  }

  /**
   * buy_sell_pro_in_order create
   */
  export type buy_sell_pro_in_orderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_in_order
     */
    select?: buy_sell_pro_in_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_in_order
     */
    omit?: buy_sell_pro_in_orderOmit<ExtArgs> | null
    /**
     * The data needed to create a buy_sell_pro_in_order.
     */
    data: XOR<buy_sell_pro_in_orderCreateInput, buy_sell_pro_in_orderUncheckedCreateInput>
  }

  /**
   * buy_sell_pro_in_order createMany
   */
  export type buy_sell_pro_in_orderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many buy_sell_pro_in_orders.
     */
    data: buy_sell_pro_in_orderCreateManyInput | buy_sell_pro_in_orderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * buy_sell_pro_in_order createManyAndReturn
   */
  export type buy_sell_pro_in_orderCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_in_order
     */
    select?: buy_sell_pro_in_orderSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_in_order
     */
    omit?: buy_sell_pro_in_orderOmit<ExtArgs> | null
    /**
     * The data used to create many buy_sell_pro_in_orders.
     */
    data: buy_sell_pro_in_orderCreateManyInput | buy_sell_pro_in_orderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * buy_sell_pro_in_order update
   */
  export type buy_sell_pro_in_orderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_in_order
     */
    select?: buy_sell_pro_in_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_in_order
     */
    omit?: buy_sell_pro_in_orderOmit<ExtArgs> | null
    /**
     * The data needed to update a buy_sell_pro_in_order.
     */
    data: XOR<buy_sell_pro_in_orderUpdateInput, buy_sell_pro_in_orderUncheckedUpdateInput>
    /**
     * Choose, which buy_sell_pro_in_order to update.
     */
    where: buy_sell_pro_in_orderWhereUniqueInput
  }

  /**
   * buy_sell_pro_in_order updateMany
   */
  export type buy_sell_pro_in_orderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update buy_sell_pro_in_orders.
     */
    data: XOR<buy_sell_pro_in_orderUpdateManyMutationInput, buy_sell_pro_in_orderUncheckedUpdateManyInput>
    /**
     * Filter which buy_sell_pro_in_orders to update
     */
    where?: buy_sell_pro_in_orderWhereInput
    /**
     * Limit how many buy_sell_pro_in_orders to update.
     */
    limit?: number
  }

  /**
   * buy_sell_pro_in_order updateManyAndReturn
   */
  export type buy_sell_pro_in_orderUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_in_order
     */
    select?: buy_sell_pro_in_orderSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_in_order
     */
    omit?: buy_sell_pro_in_orderOmit<ExtArgs> | null
    /**
     * The data used to update buy_sell_pro_in_orders.
     */
    data: XOR<buy_sell_pro_in_orderUpdateManyMutationInput, buy_sell_pro_in_orderUncheckedUpdateManyInput>
    /**
     * Filter which buy_sell_pro_in_orders to update
     */
    where?: buy_sell_pro_in_orderWhereInput
    /**
     * Limit how many buy_sell_pro_in_orders to update.
     */
    limit?: number
  }

  /**
   * buy_sell_pro_in_order upsert
   */
  export type buy_sell_pro_in_orderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_in_order
     */
    select?: buy_sell_pro_in_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_in_order
     */
    omit?: buy_sell_pro_in_orderOmit<ExtArgs> | null
    /**
     * The filter to search for the buy_sell_pro_in_order to update in case it exists.
     */
    where: buy_sell_pro_in_orderWhereUniqueInput
    /**
     * In case the buy_sell_pro_in_order found by the `where` argument doesn't exist, create a new buy_sell_pro_in_order with this data.
     */
    create: XOR<buy_sell_pro_in_orderCreateInput, buy_sell_pro_in_orderUncheckedCreateInput>
    /**
     * In case the buy_sell_pro_in_order was found with the provided `where` argument, update it with this data.
     */
    update: XOR<buy_sell_pro_in_orderUpdateInput, buy_sell_pro_in_orderUncheckedUpdateInput>
  }

  /**
   * buy_sell_pro_in_order delete
   */
  export type buy_sell_pro_in_orderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_in_order
     */
    select?: buy_sell_pro_in_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_in_order
     */
    omit?: buy_sell_pro_in_orderOmit<ExtArgs> | null
    /**
     * Filter which buy_sell_pro_in_order to delete.
     */
    where: buy_sell_pro_in_orderWhereUniqueInput
  }

  /**
   * buy_sell_pro_in_order deleteMany
   */
  export type buy_sell_pro_in_orderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which buy_sell_pro_in_orders to delete
     */
    where?: buy_sell_pro_in_orderWhereInput
    /**
     * Limit how many buy_sell_pro_in_orders to delete.
     */
    limit?: number
  }

  /**
   * buy_sell_pro_in_order without action
   */
  export type buy_sell_pro_in_orderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_in_order
     */
    select?: buy_sell_pro_in_orderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_in_order
     */
    omit?: buy_sell_pro_in_orderOmit<ExtArgs> | null
  }


  /**
   * Model buy_sell_pro_limit_open
   */

  export type AggregateBuy_sell_pro_limit_open = {
    _count: Buy_sell_pro_limit_openCountAggregateOutputType | null
    _avg: Buy_sell_pro_limit_openAvgAggregateOutputType | null
    _sum: Buy_sell_pro_limit_openSumAggregateOutputType | null
    _min: Buy_sell_pro_limit_openMinAggregateOutputType | null
    _max: Buy_sell_pro_limit_openMaxAggregateOutputType | null
  }

  export type Buy_sell_pro_limit_openAvgAggregateOutputType = {
    id: number | null
    pair_id: number | null
    base_quantity: Decimal | null
    quote_quantity: Decimal | null
    order_price: Decimal | null
    executed_base_quantity: Decimal | null
    executed_quote_quantity: Decimal | null
    stop_limit_price: Decimal | null
    oco_stop_limit_price: Decimal | null
    final_amount: Decimal | null
    buy_sell_fees: Decimal | null
    trade_id: number | null
    date_time: number | null
    cancelled_date_time: number | null
    profit: Decimal | null
    api: number | null
  }

  export type Buy_sell_pro_limit_openSumAggregateOutputType = {
    id: number | null
    pair_id: number | null
    base_quantity: Decimal | null
    quote_quantity: Decimal | null
    order_price: Decimal | null
    executed_base_quantity: Decimal | null
    executed_quote_quantity: Decimal | null
    stop_limit_price: Decimal | null
    oco_stop_limit_price: Decimal | null
    final_amount: Decimal | null
    buy_sell_fees: Decimal | null
    trade_id: bigint | null
    date_time: bigint | null
    cancelled_date_time: bigint | null
    profit: Decimal | null
    api: number | null
  }

  export type Buy_sell_pro_limit_openMinAggregateOutputType = {
    id: number | null
    user_id: string | null
    pair_id: number | null
    type: $Enums.order_side | null
    base_quantity: Decimal | null
    quote_quantity: Decimal | null
    order_price: Decimal | null
    executed_base_quantity: Decimal | null
    executed_quote_quantity: Decimal | null
    stop_limit_price: Decimal | null
    oco_stop_limit_price: Decimal | null
    final_amount: Decimal | null
    order_id: string | null
    api_order_id: string | null
    order_type: $Enums.order_type_enum | null
    buy_sell_fees: Decimal | null
    fee_currency: string | null
    status: string | null
    api_id: string | null
    response: string | null
    trade_id: bigint | null
    account_id: string | null
    date_time: bigint | null
    cancelled_date_time: bigint | null
    response_time: string | null
    profit: Decimal | null
    api: number | null
    device: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type Buy_sell_pro_limit_openMaxAggregateOutputType = {
    id: number | null
    user_id: string | null
    pair_id: number | null
    type: $Enums.order_side | null
    base_quantity: Decimal | null
    quote_quantity: Decimal | null
    order_price: Decimal | null
    executed_base_quantity: Decimal | null
    executed_quote_quantity: Decimal | null
    stop_limit_price: Decimal | null
    oco_stop_limit_price: Decimal | null
    final_amount: Decimal | null
    order_id: string | null
    api_order_id: string | null
    order_type: $Enums.order_type_enum | null
    buy_sell_fees: Decimal | null
    fee_currency: string | null
    status: string | null
    api_id: string | null
    response: string | null
    trade_id: bigint | null
    account_id: string | null
    date_time: bigint | null
    cancelled_date_time: bigint | null
    response_time: string | null
    profit: Decimal | null
    api: number | null
    device: string | null
    created_at: Date | null
    updated_at: Date | null
  }

  export type Buy_sell_pro_limit_openCountAggregateOutputType = {
    id: number
    user_id: number
    pair_id: number
    type: number
    base_quantity: number
    quote_quantity: number
    order_price: number
    executed_base_quantity: number
    executed_quote_quantity: number
    stop_limit_price: number
    oco_stop_limit_price: number
    final_amount: number
    order_id: number
    api_order_id: number
    order_type: number
    buy_sell_fees: number
    fee_currency: number
    status: number
    api_id: number
    response: number
    trade_id: number
    account_id: number
    date_time: number
    cancelled_date_time: number
    response_time: number
    profit: number
    api: number
    device: number
    created_at: number
    updated_at: number
    _all: number
  }


  export type Buy_sell_pro_limit_openAvgAggregateInputType = {
    id?: true
    pair_id?: true
    base_quantity?: true
    quote_quantity?: true
    order_price?: true
    executed_base_quantity?: true
    executed_quote_quantity?: true
    stop_limit_price?: true
    oco_stop_limit_price?: true
    final_amount?: true
    buy_sell_fees?: true
    trade_id?: true
    date_time?: true
    cancelled_date_time?: true
    profit?: true
    api?: true
  }

  export type Buy_sell_pro_limit_openSumAggregateInputType = {
    id?: true
    pair_id?: true
    base_quantity?: true
    quote_quantity?: true
    order_price?: true
    executed_base_quantity?: true
    executed_quote_quantity?: true
    stop_limit_price?: true
    oco_stop_limit_price?: true
    final_amount?: true
    buy_sell_fees?: true
    trade_id?: true
    date_time?: true
    cancelled_date_time?: true
    profit?: true
    api?: true
  }

  export type Buy_sell_pro_limit_openMinAggregateInputType = {
    id?: true
    user_id?: true
    pair_id?: true
    type?: true
    base_quantity?: true
    quote_quantity?: true
    order_price?: true
    executed_base_quantity?: true
    executed_quote_quantity?: true
    stop_limit_price?: true
    oco_stop_limit_price?: true
    final_amount?: true
    order_id?: true
    api_order_id?: true
    order_type?: true
    buy_sell_fees?: true
    fee_currency?: true
    status?: true
    api_id?: true
    response?: true
    trade_id?: true
    account_id?: true
    date_time?: true
    cancelled_date_time?: true
    response_time?: true
    profit?: true
    api?: true
    device?: true
    created_at?: true
    updated_at?: true
  }

  export type Buy_sell_pro_limit_openMaxAggregateInputType = {
    id?: true
    user_id?: true
    pair_id?: true
    type?: true
    base_quantity?: true
    quote_quantity?: true
    order_price?: true
    executed_base_quantity?: true
    executed_quote_quantity?: true
    stop_limit_price?: true
    oco_stop_limit_price?: true
    final_amount?: true
    order_id?: true
    api_order_id?: true
    order_type?: true
    buy_sell_fees?: true
    fee_currency?: true
    status?: true
    api_id?: true
    response?: true
    trade_id?: true
    account_id?: true
    date_time?: true
    cancelled_date_time?: true
    response_time?: true
    profit?: true
    api?: true
    device?: true
    created_at?: true
    updated_at?: true
  }

  export type Buy_sell_pro_limit_openCountAggregateInputType = {
    id?: true
    user_id?: true
    pair_id?: true
    type?: true
    base_quantity?: true
    quote_quantity?: true
    order_price?: true
    executed_base_quantity?: true
    executed_quote_quantity?: true
    stop_limit_price?: true
    oco_stop_limit_price?: true
    final_amount?: true
    order_id?: true
    api_order_id?: true
    order_type?: true
    buy_sell_fees?: true
    fee_currency?: true
    status?: true
    api_id?: true
    response?: true
    trade_id?: true
    account_id?: true
    date_time?: true
    cancelled_date_time?: true
    response_time?: true
    profit?: true
    api?: true
    device?: true
    created_at?: true
    updated_at?: true
    _all?: true
  }

  export type Buy_sell_pro_limit_openAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which buy_sell_pro_limit_open to aggregate.
     */
    where?: buy_sell_pro_limit_openWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of buy_sell_pro_limit_opens to fetch.
     */
    orderBy?: buy_sell_pro_limit_openOrderByWithRelationInput | buy_sell_pro_limit_openOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: buy_sell_pro_limit_openWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` buy_sell_pro_limit_opens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` buy_sell_pro_limit_opens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned buy_sell_pro_limit_opens
    **/
    _count?: true | Buy_sell_pro_limit_openCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Buy_sell_pro_limit_openAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Buy_sell_pro_limit_openSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Buy_sell_pro_limit_openMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Buy_sell_pro_limit_openMaxAggregateInputType
  }

  export type GetBuy_sell_pro_limit_openAggregateType<T extends Buy_sell_pro_limit_openAggregateArgs> = {
        [P in keyof T & keyof AggregateBuy_sell_pro_limit_open]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBuy_sell_pro_limit_open[P]>
      : GetScalarType<T[P], AggregateBuy_sell_pro_limit_open[P]>
  }




  export type buy_sell_pro_limit_openGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: buy_sell_pro_limit_openWhereInput
    orderBy?: buy_sell_pro_limit_openOrderByWithAggregationInput | buy_sell_pro_limit_openOrderByWithAggregationInput[]
    by: Buy_sell_pro_limit_openScalarFieldEnum[] | Buy_sell_pro_limit_openScalarFieldEnum
    having?: buy_sell_pro_limit_openScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Buy_sell_pro_limit_openCountAggregateInputType | true
    _avg?: Buy_sell_pro_limit_openAvgAggregateInputType
    _sum?: Buy_sell_pro_limit_openSumAggregateInputType
    _min?: Buy_sell_pro_limit_openMinAggregateInputType
    _max?: Buy_sell_pro_limit_openMaxAggregateInputType
  }

  export type Buy_sell_pro_limit_openGroupByOutputType = {
    id: number
    user_id: string
    pair_id: number
    type: $Enums.order_side
    base_quantity: Decimal
    quote_quantity: Decimal
    order_price: Decimal
    executed_base_quantity: Decimal
    executed_quote_quantity: Decimal
    stop_limit_price: Decimal
    oco_stop_limit_price: Decimal | null
    final_amount: Decimal
    order_id: string
    api_order_id: string
    order_type: $Enums.order_type_enum
    buy_sell_fees: Decimal
    fee_currency: string | null
    status: string
    api_id: string
    response: string | null
    trade_id: bigint
    account_id: string
    date_time: bigint | null
    cancelled_date_time: bigint | null
    response_time: string
    profit: Decimal
    api: number
    device: string | null
    created_at: Date
    updated_at: Date | null
    _count: Buy_sell_pro_limit_openCountAggregateOutputType | null
    _avg: Buy_sell_pro_limit_openAvgAggregateOutputType | null
    _sum: Buy_sell_pro_limit_openSumAggregateOutputType | null
    _min: Buy_sell_pro_limit_openMinAggregateOutputType | null
    _max: Buy_sell_pro_limit_openMaxAggregateOutputType | null
  }

  type GetBuy_sell_pro_limit_openGroupByPayload<T extends buy_sell_pro_limit_openGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Buy_sell_pro_limit_openGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Buy_sell_pro_limit_openGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Buy_sell_pro_limit_openGroupByOutputType[P]>
            : GetScalarType<T[P], Buy_sell_pro_limit_openGroupByOutputType[P]>
        }
      >
    >


  export type buy_sell_pro_limit_openSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    pair_id?: boolean
    type?: boolean
    base_quantity?: boolean
    quote_quantity?: boolean
    order_price?: boolean
    executed_base_quantity?: boolean
    executed_quote_quantity?: boolean
    stop_limit_price?: boolean
    oco_stop_limit_price?: boolean
    final_amount?: boolean
    order_id?: boolean
    api_order_id?: boolean
    order_type?: boolean
    buy_sell_fees?: boolean
    fee_currency?: boolean
    status?: boolean
    api_id?: boolean
    response?: boolean
    trade_id?: boolean
    account_id?: boolean
    date_time?: boolean
    cancelled_date_time?: boolean
    response_time?: boolean
    profit?: boolean
    api?: boolean
    device?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["buy_sell_pro_limit_open"]>

  export type buy_sell_pro_limit_openSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    pair_id?: boolean
    type?: boolean
    base_quantity?: boolean
    quote_quantity?: boolean
    order_price?: boolean
    executed_base_quantity?: boolean
    executed_quote_quantity?: boolean
    stop_limit_price?: boolean
    oco_stop_limit_price?: boolean
    final_amount?: boolean
    order_id?: boolean
    api_order_id?: boolean
    order_type?: boolean
    buy_sell_fees?: boolean
    fee_currency?: boolean
    status?: boolean
    api_id?: boolean
    response?: boolean
    trade_id?: boolean
    account_id?: boolean
    date_time?: boolean
    cancelled_date_time?: boolean
    response_time?: boolean
    profit?: boolean
    api?: boolean
    device?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["buy_sell_pro_limit_open"]>

  export type buy_sell_pro_limit_openSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    pair_id?: boolean
    type?: boolean
    base_quantity?: boolean
    quote_quantity?: boolean
    order_price?: boolean
    executed_base_quantity?: boolean
    executed_quote_quantity?: boolean
    stop_limit_price?: boolean
    oco_stop_limit_price?: boolean
    final_amount?: boolean
    order_id?: boolean
    api_order_id?: boolean
    order_type?: boolean
    buy_sell_fees?: boolean
    fee_currency?: boolean
    status?: boolean
    api_id?: boolean
    response?: boolean
    trade_id?: boolean
    account_id?: boolean
    date_time?: boolean
    cancelled_date_time?: boolean
    response_time?: boolean
    profit?: boolean
    api?: boolean
    device?: boolean
    created_at?: boolean
    updated_at?: boolean
  }, ExtArgs["result"]["buy_sell_pro_limit_open"]>

  export type buy_sell_pro_limit_openSelectScalar = {
    id?: boolean
    user_id?: boolean
    pair_id?: boolean
    type?: boolean
    base_quantity?: boolean
    quote_quantity?: boolean
    order_price?: boolean
    executed_base_quantity?: boolean
    executed_quote_quantity?: boolean
    stop_limit_price?: boolean
    oco_stop_limit_price?: boolean
    final_amount?: boolean
    order_id?: boolean
    api_order_id?: boolean
    order_type?: boolean
    buy_sell_fees?: boolean
    fee_currency?: boolean
    status?: boolean
    api_id?: boolean
    response?: boolean
    trade_id?: boolean
    account_id?: boolean
    date_time?: boolean
    cancelled_date_time?: boolean
    response_time?: boolean
    profit?: boolean
    api?: boolean
    device?: boolean
    created_at?: boolean
    updated_at?: boolean
  }

  export type buy_sell_pro_limit_openOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "pair_id" | "type" | "base_quantity" | "quote_quantity" | "order_price" | "executed_base_quantity" | "executed_quote_quantity" | "stop_limit_price" | "oco_stop_limit_price" | "final_amount" | "order_id" | "api_order_id" | "order_type" | "buy_sell_fees" | "fee_currency" | "status" | "api_id" | "response" | "trade_id" | "account_id" | "date_time" | "cancelled_date_time" | "response_time" | "profit" | "api" | "device" | "created_at" | "updated_at", ExtArgs["result"]["buy_sell_pro_limit_open"]>

  export type $buy_sell_pro_limit_openPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "buy_sell_pro_limit_open"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      user_id: string
      pair_id: number
      type: $Enums.order_side
      base_quantity: Prisma.Decimal
      quote_quantity: Prisma.Decimal
      order_price: Prisma.Decimal
      executed_base_quantity: Prisma.Decimal
      executed_quote_quantity: Prisma.Decimal
      stop_limit_price: Prisma.Decimal
      oco_stop_limit_price: Prisma.Decimal | null
      final_amount: Prisma.Decimal
      order_id: string
      api_order_id: string
      order_type: $Enums.order_type_enum
      buy_sell_fees: Prisma.Decimal
      fee_currency: string | null
      status: string
      api_id: string
      response: string | null
      trade_id: bigint
      account_id: string
      date_time: bigint | null
      cancelled_date_time: bigint | null
      response_time: string
      profit: Prisma.Decimal
      api: number
      device: string | null
      created_at: Date
      updated_at: Date | null
    }, ExtArgs["result"]["buy_sell_pro_limit_open"]>
    composites: {}
  }

  type buy_sell_pro_limit_openGetPayload<S extends boolean | null | undefined | buy_sell_pro_limit_openDefaultArgs> = $Result.GetResult<Prisma.$buy_sell_pro_limit_openPayload, S>

  type buy_sell_pro_limit_openCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<buy_sell_pro_limit_openFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Buy_sell_pro_limit_openCountAggregateInputType | true
    }

  export interface buy_sell_pro_limit_openDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['buy_sell_pro_limit_open'], meta: { name: 'buy_sell_pro_limit_open' } }
    /**
     * Find zero or one Buy_sell_pro_limit_open that matches the filter.
     * @param {buy_sell_pro_limit_openFindUniqueArgs} args - Arguments to find a Buy_sell_pro_limit_open
     * @example
     * // Get one Buy_sell_pro_limit_open
     * const buy_sell_pro_limit_open = await prisma.buy_sell_pro_limit_open.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends buy_sell_pro_limit_openFindUniqueArgs>(args: SelectSubset<T, buy_sell_pro_limit_openFindUniqueArgs<ExtArgs>>): Prisma__buy_sell_pro_limit_openClient<$Result.GetResult<Prisma.$buy_sell_pro_limit_openPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Buy_sell_pro_limit_open that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {buy_sell_pro_limit_openFindUniqueOrThrowArgs} args - Arguments to find a Buy_sell_pro_limit_open
     * @example
     * // Get one Buy_sell_pro_limit_open
     * const buy_sell_pro_limit_open = await prisma.buy_sell_pro_limit_open.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends buy_sell_pro_limit_openFindUniqueOrThrowArgs>(args: SelectSubset<T, buy_sell_pro_limit_openFindUniqueOrThrowArgs<ExtArgs>>): Prisma__buy_sell_pro_limit_openClient<$Result.GetResult<Prisma.$buy_sell_pro_limit_openPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Buy_sell_pro_limit_open that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_pro_limit_openFindFirstArgs} args - Arguments to find a Buy_sell_pro_limit_open
     * @example
     * // Get one Buy_sell_pro_limit_open
     * const buy_sell_pro_limit_open = await prisma.buy_sell_pro_limit_open.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends buy_sell_pro_limit_openFindFirstArgs>(args?: SelectSubset<T, buy_sell_pro_limit_openFindFirstArgs<ExtArgs>>): Prisma__buy_sell_pro_limit_openClient<$Result.GetResult<Prisma.$buy_sell_pro_limit_openPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Buy_sell_pro_limit_open that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_pro_limit_openFindFirstOrThrowArgs} args - Arguments to find a Buy_sell_pro_limit_open
     * @example
     * // Get one Buy_sell_pro_limit_open
     * const buy_sell_pro_limit_open = await prisma.buy_sell_pro_limit_open.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends buy_sell_pro_limit_openFindFirstOrThrowArgs>(args?: SelectSubset<T, buy_sell_pro_limit_openFindFirstOrThrowArgs<ExtArgs>>): Prisma__buy_sell_pro_limit_openClient<$Result.GetResult<Prisma.$buy_sell_pro_limit_openPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Buy_sell_pro_limit_opens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_pro_limit_openFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Buy_sell_pro_limit_opens
     * const buy_sell_pro_limit_opens = await prisma.buy_sell_pro_limit_open.findMany()
     * 
     * // Get first 10 Buy_sell_pro_limit_opens
     * const buy_sell_pro_limit_opens = await prisma.buy_sell_pro_limit_open.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const buy_sell_pro_limit_openWithIdOnly = await prisma.buy_sell_pro_limit_open.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends buy_sell_pro_limit_openFindManyArgs>(args?: SelectSubset<T, buy_sell_pro_limit_openFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$buy_sell_pro_limit_openPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Buy_sell_pro_limit_open.
     * @param {buy_sell_pro_limit_openCreateArgs} args - Arguments to create a Buy_sell_pro_limit_open.
     * @example
     * // Create one Buy_sell_pro_limit_open
     * const Buy_sell_pro_limit_open = await prisma.buy_sell_pro_limit_open.create({
     *   data: {
     *     // ... data to create a Buy_sell_pro_limit_open
     *   }
     * })
     * 
     */
    create<T extends buy_sell_pro_limit_openCreateArgs>(args: SelectSubset<T, buy_sell_pro_limit_openCreateArgs<ExtArgs>>): Prisma__buy_sell_pro_limit_openClient<$Result.GetResult<Prisma.$buy_sell_pro_limit_openPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Buy_sell_pro_limit_opens.
     * @param {buy_sell_pro_limit_openCreateManyArgs} args - Arguments to create many Buy_sell_pro_limit_opens.
     * @example
     * // Create many Buy_sell_pro_limit_opens
     * const buy_sell_pro_limit_open = await prisma.buy_sell_pro_limit_open.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends buy_sell_pro_limit_openCreateManyArgs>(args?: SelectSubset<T, buy_sell_pro_limit_openCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Buy_sell_pro_limit_opens and returns the data saved in the database.
     * @param {buy_sell_pro_limit_openCreateManyAndReturnArgs} args - Arguments to create many Buy_sell_pro_limit_opens.
     * @example
     * // Create many Buy_sell_pro_limit_opens
     * const buy_sell_pro_limit_open = await prisma.buy_sell_pro_limit_open.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Buy_sell_pro_limit_opens and only return the `id`
     * const buy_sell_pro_limit_openWithIdOnly = await prisma.buy_sell_pro_limit_open.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends buy_sell_pro_limit_openCreateManyAndReturnArgs>(args?: SelectSubset<T, buy_sell_pro_limit_openCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$buy_sell_pro_limit_openPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Buy_sell_pro_limit_open.
     * @param {buy_sell_pro_limit_openDeleteArgs} args - Arguments to delete one Buy_sell_pro_limit_open.
     * @example
     * // Delete one Buy_sell_pro_limit_open
     * const Buy_sell_pro_limit_open = await prisma.buy_sell_pro_limit_open.delete({
     *   where: {
     *     // ... filter to delete one Buy_sell_pro_limit_open
     *   }
     * })
     * 
     */
    delete<T extends buy_sell_pro_limit_openDeleteArgs>(args: SelectSubset<T, buy_sell_pro_limit_openDeleteArgs<ExtArgs>>): Prisma__buy_sell_pro_limit_openClient<$Result.GetResult<Prisma.$buy_sell_pro_limit_openPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Buy_sell_pro_limit_open.
     * @param {buy_sell_pro_limit_openUpdateArgs} args - Arguments to update one Buy_sell_pro_limit_open.
     * @example
     * // Update one Buy_sell_pro_limit_open
     * const buy_sell_pro_limit_open = await prisma.buy_sell_pro_limit_open.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends buy_sell_pro_limit_openUpdateArgs>(args: SelectSubset<T, buy_sell_pro_limit_openUpdateArgs<ExtArgs>>): Prisma__buy_sell_pro_limit_openClient<$Result.GetResult<Prisma.$buy_sell_pro_limit_openPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Buy_sell_pro_limit_opens.
     * @param {buy_sell_pro_limit_openDeleteManyArgs} args - Arguments to filter Buy_sell_pro_limit_opens to delete.
     * @example
     * // Delete a few Buy_sell_pro_limit_opens
     * const { count } = await prisma.buy_sell_pro_limit_open.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends buy_sell_pro_limit_openDeleteManyArgs>(args?: SelectSubset<T, buy_sell_pro_limit_openDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Buy_sell_pro_limit_opens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_pro_limit_openUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Buy_sell_pro_limit_opens
     * const buy_sell_pro_limit_open = await prisma.buy_sell_pro_limit_open.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends buy_sell_pro_limit_openUpdateManyArgs>(args: SelectSubset<T, buy_sell_pro_limit_openUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Buy_sell_pro_limit_opens and returns the data updated in the database.
     * @param {buy_sell_pro_limit_openUpdateManyAndReturnArgs} args - Arguments to update many Buy_sell_pro_limit_opens.
     * @example
     * // Update many Buy_sell_pro_limit_opens
     * const buy_sell_pro_limit_open = await prisma.buy_sell_pro_limit_open.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Buy_sell_pro_limit_opens and only return the `id`
     * const buy_sell_pro_limit_openWithIdOnly = await prisma.buy_sell_pro_limit_open.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends buy_sell_pro_limit_openUpdateManyAndReturnArgs>(args: SelectSubset<T, buy_sell_pro_limit_openUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$buy_sell_pro_limit_openPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Buy_sell_pro_limit_open.
     * @param {buy_sell_pro_limit_openUpsertArgs} args - Arguments to update or create a Buy_sell_pro_limit_open.
     * @example
     * // Update or create a Buy_sell_pro_limit_open
     * const buy_sell_pro_limit_open = await prisma.buy_sell_pro_limit_open.upsert({
     *   create: {
     *     // ... data to create a Buy_sell_pro_limit_open
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Buy_sell_pro_limit_open we want to update
     *   }
     * })
     */
    upsert<T extends buy_sell_pro_limit_openUpsertArgs>(args: SelectSubset<T, buy_sell_pro_limit_openUpsertArgs<ExtArgs>>): Prisma__buy_sell_pro_limit_openClient<$Result.GetResult<Prisma.$buy_sell_pro_limit_openPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Buy_sell_pro_limit_opens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_pro_limit_openCountArgs} args - Arguments to filter Buy_sell_pro_limit_opens to count.
     * @example
     * // Count the number of Buy_sell_pro_limit_opens
     * const count = await prisma.buy_sell_pro_limit_open.count({
     *   where: {
     *     // ... the filter for the Buy_sell_pro_limit_opens we want to count
     *   }
     * })
    **/
    count<T extends buy_sell_pro_limit_openCountArgs>(
      args?: Subset<T, buy_sell_pro_limit_openCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Buy_sell_pro_limit_openCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Buy_sell_pro_limit_open.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Buy_sell_pro_limit_openAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Buy_sell_pro_limit_openAggregateArgs>(args: Subset<T, Buy_sell_pro_limit_openAggregateArgs>): Prisma.PrismaPromise<GetBuy_sell_pro_limit_openAggregateType<T>>

    /**
     * Group by Buy_sell_pro_limit_open.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {buy_sell_pro_limit_openGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends buy_sell_pro_limit_openGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: buy_sell_pro_limit_openGroupByArgs['orderBy'] }
        : { orderBy?: buy_sell_pro_limit_openGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, buy_sell_pro_limit_openGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBuy_sell_pro_limit_openGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the buy_sell_pro_limit_open model
   */
  readonly fields: buy_sell_pro_limit_openFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for buy_sell_pro_limit_open.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__buy_sell_pro_limit_openClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the buy_sell_pro_limit_open model
   */
  interface buy_sell_pro_limit_openFieldRefs {
    readonly id: FieldRef<"buy_sell_pro_limit_open", 'Int'>
    readonly user_id: FieldRef<"buy_sell_pro_limit_open", 'String'>
    readonly pair_id: FieldRef<"buy_sell_pro_limit_open", 'Int'>
    readonly type: FieldRef<"buy_sell_pro_limit_open", 'order_side'>
    readonly base_quantity: FieldRef<"buy_sell_pro_limit_open", 'Decimal'>
    readonly quote_quantity: FieldRef<"buy_sell_pro_limit_open", 'Decimal'>
    readonly order_price: FieldRef<"buy_sell_pro_limit_open", 'Decimal'>
    readonly executed_base_quantity: FieldRef<"buy_sell_pro_limit_open", 'Decimal'>
    readonly executed_quote_quantity: FieldRef<"buy_sell_pro_limit_open", 'Decimal'>
    readonly stop_limit_price: FieldRef<"buy_sell_pro_limit_open", 'Decimal'>
    readonly oco_stop_limit_price: FieldRef<"buy_sell_pro_limit_open", 'Decimal'>
    readonly final_amount: FieldRef<"buy_sell_pro_limit_open", 'Decimal'>
    readonly order_id: FieldRef<"buy_sell_pro_limit_open", 'String'>
    readonly api_order_id: FieldRef<"buy_sell_pro_limit_open", 'String'>
    readonly order_type: FieldRef<"buy_sell_pro_limit_open", 'order_type_enum'>
    readonly buy_sell_fees: FieldRef<"buy_sell_pro_limit_open", 'Decimal'>
    readonly fee_currency: FieldRef<"buy_sell_pro_limit_open", 'String'>
    readonly status: FieldRef<"buy_sell_pro_limit_open", 'String'>
    readonly api_id: FieldRef<"buy_sell_pro_limit_open", 'String'>
    readonly response: FieldRef<"buy_sell_pro_limit_open", 'String'>
    readonly trade_id: FieldRef<"buy_sell_pro_limit_open", 'BigInt'>
    readonly account_id: FieldRef<"buy_sell_pro_limit_open", 'String'>
    readonly date_time: FieldRef<"buy_sell_pro_limit_open", 'BigInt'>
    readonly cancelled_date_time: FieldRef<"buy_sell_pro_limit_open", 'BigInt'>
    readonly response_time: FieldRef<"buy_sell_pro_limit_open", 'String'>
    readonly profit: FieldRef<"buy_sell_pro_limit_open", 'Decimal'>
    readonly api: FieldRef<"buy_sell_pro_limit_open", 'Int'>
    readonly device: FieldRef<"buy_sell_pro_limit_open", 'String'>
    readonly created_at: FieldRef<"buy_sell_pro_limit_open", 'DateTime'>
    readonly updated_at: FieldRef<"buy_sell_pro_limit_open", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * buy_sell_pro_limit_open findUnique
   */
  export type buy_sell_pro_limit_openFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_limit_open
     */
    select?: buy_sell_pro_limit_openSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_limit_open
     */
    omit?: buy_sell_pro_limit_openOmit<ExtArgs> | null
    /**
     * Filter, which buy_sell_pro_limit_open to fetch.
     */
    where: buy_sell_pro_limit_openWhereUniqueInput
  }

  /**
   * buy_sell_pro_limit_open findUniqueOrThrow
   */
  export type buy_sell_pro_limit_openFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_limit_open
     */
    select?: buy_sell_pro_limit_openSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_limit_open
     */
    omit?: buy_sell_pro_limit_openOmit<ExtArgs> | null
    /**
     * Filter, which buy_sell_pro_limit_open to fetch.
     */
    where: buy_sell_pro_limit_openWhereUniqueInput
  }

  /**
   * buy_sell_pro_limit_open findFirst
   */
  export type buy_sell_pro_limit_openFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_limit_open
     */
    select?: buy_sell_pro_limit_openSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_limit_open
     */
    omit?: buy_sell_pro_limit_openOmit<ExtArgs> | null
    /**
     * Filter, which buy_sell_pro_limit_open to fetch.
     */
    where?: buy_sell_pro_limit_openWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of buy_sell_pro_limit_opens to fetch.
     */
    orderBy?: buy_sell_pro_limit_openOrderByWithRelationInput | buy_sell_pro_limit_openOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for buy_sell_pro_limit_opens.
     */
    cursor?: buy_sell_pro_limit_openWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` buy_sell_pro_limit_opens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` buy_sell_pro_limit_opens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of buy_sell_pro_limit_opens.
     */
    distinct?: Buy_sell_pro_limit_openScalarFieldEnum | Buy_sell_pro_limit_openScalarFieldEnum[]
  }

  /**
   * buy_sell_pro_limit_open findFirstOrThrow
   */
  export type buy_sell_pro_limit_openFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_limit_open
     */
    select?: buy_sell_pro_limit_openSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_limit_open
     */
    omit?: buy_sell_pro_limit_openOmit<ExtArgs> | null
    /**
     * Filter, which buy_sell_pro_limit_open to fetch.
     */
    where?: buy_sell_pro_limit_openWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of buy_sell_pro_limit_opens to fetch.
     */
    orderBy?: buy_sell_pro_limit_openOrderByWithRelationInput | buy_sell_pro_limit_openOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for buy_sell_pro_limit_opens.
     */
    cursor?: buy_sell_pro_limit_openWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` buy_sell_pro_limit_opens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` buy_sell_pro_limit_opens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of buy_sell_pro_limit_opens.
     */
    distinct?: Buy_sell_pro_limit_openScalarFieldEnum | Buy_sell_pro_limit_openScalarFieldEnum[]
  }

  /**
   * buy_sell_pro_limit_open findMany
   */
  export type buy_sell_pro_limit_openFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_limit_open
     */
    select?: buy_sell_pro_limit_openSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_limit_open
     */
    omit?: buy_sell_pro_limit_openOmit<ExtArgs> | null
    /**
     * Filter, which buy_sell_pro_limit_opens to fetch.
     */
    where?: buy_sell_pro_limit_openWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of buy_sell_pro_limit_opens to fetch.
     */
    orderBy?: buy_sell_pro_limit_openOrderByWithRelationInput | buy_sell_pro_limit_openOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing buy_sell_pro_limit_opens.
     */
    cursor?: buy_sell_pro_limit_openWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` buy_sell_pro_limit_opens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` buy_sell_pro_limit_opens.
     */
    skip?: number
    distinct?: Buy_sell_pro_limit_openScalarFieldEnum | Buy_sell_pro_limit_openScalarFieldEnum[]
  }

  /**
   * buy_sell_pro_limit_open create
   */
  export type buy_sell_pro_limit_openCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_limit_open
     */
    select?: buy_sell_pro_limit_openSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_limit_open
     */
    omit?: buy_sell_pro_limit_openOmit<ExtArgs> | null
    /**
     * The data needed to create a buy_sell_pro_limit_open.
     */
    data: XOR<buy_sell_pro_limit_openCreateInput, buy_sell_pro_limit_openUncheckedCreateInput>
  }

  /**
   * buy_sell_pro_limit_open createMany
   */
  export type buy_sell_pro_limit_openCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many buy_sell_pro_limit_opens.
     */
    data: buy_sell_pro_limit_openCreateManyInput | buy_sell_pro_limit_openCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * buy_sell_pro_limit_open createManyAndReturn
   */
  export type buy_sell_pro_limit_openCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_limit_open
     */
    select?: buy_sell_pro_limit_openSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_limit_open
     */
    omit?: buy_sell_pro_limit_openOmit<ExtArgs> | null
    /**
     * The data used to create many buy_sell_pro_limit_opens.
     */
    data: buy_sell_pro_limit_openCreateManyInput | buy_sell_pro_limit_openCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * buy_sell_pro_limit_open update
   */
  export type buy_sell_pro_limit_openUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_limit_open
     */
    select?: buy_sell_pro_limit_openSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_limit_open
     */
    omit?: buy_sell_pro_limit_openOmit<ExtArgs> | null
    /**
     * The data needed to update a buy_sell_pro_limit_open.
     */
    data: XOR<buy_sell_pro_limit_openUpdateInput, buy_sell_pro_limit_openUncheckedUpdateInput>
    /**
     * Choose, which buy_sell_pro_limit_open to update.
     */
    where: buy_sell_pro_limit_openWhereUniqueInput
  }

  /**
   * buy_sell_pro_limit_open updateMany
   */
  export type buy_sell_pro_limit_openUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update buy_sell_pro_limit_opens.
     */
    data: XOR<buy_sell_pro_limit_openUpdateManyMutationInput, buy_sell_pro_limit_openUncheckedUpdateManyInput>
    /**
     * Filter which buy_sell_pro_limit_opens to update
     */
    where?: buy_sell_pro_limit_openWhereInput
    /**
     * Limit how many buy_sell_pro_limit_opens to update.
     */
    limit?: number
  }

  /**
   * buy_sell_pro_limit_open updateManyAndReturn
   */
  export type buy_sell_pro_limit_openUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_limit_open
     */
    select?: buy_sell_pro_limit_openSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_limit_open
     */
    omit?: buy_sell_pro_limit_openOmit<ExtArgs> | null
    /**
     * The data used to update buy_sell_pro_limit_opens.
     */
    data: XOR<buy_sell_pro_limit_openUpdateManyMutationInput, buy_sell_pro_limit_openUncheckedUpdateManyInput>
    /**
     * Filter which buy_sell_pro_limit_opens to update
     */
    where?: buy_sell_pro_limit_openWhereInput
    /**
     * Limit how many buy_sell_pro_limit_opens to update.
     */
    limit?: number
  }

  /**
   * buy_sell_pro_limit_open upsert
   */
  export type buy_sell_pro_limit_openUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_limit_open
     */
    select?: buy_sell_pro_limit_openSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_limit_open
     */
    omit?: buy_sell_pro_limit_openOmit<ExtArgs> | null
    /**
     * The filter to search for the buy_sell_pro_limit_open to update in case it exists.
     */
    where: buy_sell_pro_limit_openWhereUniqueInput
    /**
     * In case the buy_sell_pro_limit_open found by the `where` argument doesn't exist, create a new buy_sell_pro_limit_open with this data.
     */
    create: XOR<buy_sell_pro_limit_openCreateInput, buy_sell_pro_limit_openUncheckedCreateInput>
    /**
     * In case the buy_sell_pro_limit_open was found with the provided `where` argument, update it with this data.
     */
    update: XOR<buy_sell_pro_limit_openUpdateInput, buy_sell_pro_limit_openUncheckedUpdateInput>
  }

  /**
   * buy_sell_pro_limit_open delete
   */
  export type buy_sell_pro_limit_openDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_limit_open
     */
    select?: buy_sell_pro_limit_openSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_limit_open
     */
    omit?: buy_sell_pro_limit_openOmit<ExtArgs> | null
    /**
     * Filter which buy_sell_pro_limit_open to delete.
     */
    where: buy_sell_pro_limit_openWhereUniqueInput
  }

  /**
   * buy_sell_pro_limit_open deleteMany
   */
  export type buy_sell_pro_limit_openDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which buy_sell_pro_limit_opens to delete
     */
    where?: buy_sell_pro_limit_openWhereInput
    /**
     * Limit how many buy_sell_pro_limit_opens to delete.
     */
    limit?: number
  }

  /**
   * buy_sell_pro_limit_open without action
   */
  export type buy_sell_pro_limit_openDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the buy_sell_pro_limit_open
     */
    select?: buy_sell_pro_limit_openSelect<ExtArgs> | null
    /**
     * Omit specific fields from the buy_sell_pro_limit_open
     */
    omit?: buy_sell_pro_limit_openOmit<ExtArgs> | null
  }


  /**
   * Model deposit_history
   */

  export type AggregateDeposit_history = {
    _count: Deposit_historyCountAggregateOutputType | null
    _avg: Deposit_historyAvgAggregateOutputType | null
    _sum: Deposit_historySumAggregateOutputType | null
    _min: Deposit_historyMinAggregateOutputType | null
    _max: Deposit_historyMaxAggregateOutputType | null
  }

  export type Deposit_historyAvgAggregateOutputType = {
    id: number | null
    chain_id: number | null
    amount: Decimal | null
    final_amount: Decimal | null
  }

  export type Deposit_historySumAggregateOutputType = {
    id: number | null
    chain_id: number | null
    amount: Decimal | null
    final_amount: Decimal | null
  }

  export type Deposit_historyMinAggregateOutputType = {
    id: number | null
    date: Date | null
    user_id: string | null
    coin_id: string | null
    chain_id: number | null
    memo: string | null
    address: string | null
    amount: Decimal | null
    final_amount: Decimal | null
    transaction_id: string | null
    status: $Enums.deposit_status | null
  }

  export type Deposit_historyMaxAggregateOutputType = {
    id: number | null
    date: Date | null
    user_id: string | null
    coin_id: string | null
    chain_id: number | null
    memo: string | null
    address: string | null
    amount: Decimal | null
    final_amount: Decimal | null
    transaction_id: string | null
    status: $Enums.deposit_status | null
  }

  export type Deposit_historyCountAggregateOutputType = {
    id: number
    date: number
    user_id: number
    coin_id: number
    chain_id: number
    memo: number
    address: number
    amount: number
    final_amount: number
    transaction_id: number
    status: number
    _all: number
  }


  export type Deposit_historyAvgAggregateInputType = {
    id?: true
    chain_id?: true
    amount?: true
    final_amount?: true
  }

  export type Deposit_historySumAggregateInputType = {
    id?: true
    chain_id?: true
    amount?: true
    final_amount?: true
  }

  export type Deposit_historyMinAggregateInputType = {
    id?: true
    date?: true
    user_id?: true
    coin_id?: true
    chain_id?: true
    memo?: true
    address?: true
    amount?: true
    final_amount?: true
    transaction_id?: true
    status?: true
  }

  export type Deposit_historyMaxAggregateInputType = {
    id?: true
    date?: true
    user_id?: true
    coin_id?: true
    chain_id?: true
    memo?: true
    address?: true
    amount?: true
    final_amount?: true
    transaction_id?: true
    status?: true
  }

  export type Deposit_historyCountAggregateInputType = {
    id?: true
    date?: true
    user_id?: true
    coin_id?: true
    chain_id?: true
    memo?: true
    address?: true
    amount?: true
    final_amount?: true
    transaction_id?: true
    status?: true
    _all?: true
  }

  export type Deposit_historyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which deposit_history to aggregate.
     */
    where?: deposit_historyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of deposit_histories to fetch.
     */
    orderBy?: deposit_historyOrderByWithRelationInput | deposit_historyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: deposit_historyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` deposit_histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` deposit_histories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned deposit_histories
    **/
    _count?: true | Deposit_historyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Deposit_historyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Deposit_historySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Deposit_historyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Deposit_historyMaxAggregateInputType
  }

  export type GetDeposit_historyAggregateType<T extends Deposit_historyAggregateArgs> = {
        [P in keyof T & keyof AggregateDeposit_history]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDeposit_history[P]>
      : GetScalarType<T[P], AggregateDeposit_history[P]>
  }




  export type deposit_historyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: deposit_historyWhereInput
    orderBy?: deposit_historyOrderByWithAggregationInput | deposit_historyOrderByWithAggregationInput[]
    by: Deposit_historyScalarFieldEnum[] | Deposit_historyScalarFieldEnum
    having?: deposit_historyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Deposit_historyCountAggregateInputType | true
    _avg?: Deposit_historyAvgAggregateInputType
    _sum?: Deposit_historySumAggregateInputType
    _min?: Deposit_historyMinAggregateInputType
    _max?: Deposit_historyMaxAggregateInputType
  }

  export type Deposit_historyGroupByOutputType = {
    id: number
    date: Date
    user_id: string
    coin_id: string
    chain_id: number
    memo: string
    address: string
    amount: Decimal
    final_amount: Decimal
    transaction_id: string
    status: $Enums.deposit_status | null
    _count: Deposit_historyCountAggregateOutputType | null
    _avg: Deposit_historyAvgAggregateOutputType | null
    _sum: Deposit_historySumAggregateOutputType | null
    _min: Deposit_historyMinAggregateOutputType | null
    _max: Deposit_historyMaxAggregateOutputType | null
  }

  type GetDeposit_historyGroupByPayload<T extends deposit_historyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Deposit_historyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Deposit_historyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Deposit_historyGroupByOutputType[P]>
            : GetScalarType<T[P], Deposit_historyGroupByOutputType[P]>
        }
      >
    >


  export type deposit_historySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    user_id?: boolean
    coin_id?: boolean
    chain_id?: boolean
    memo?: boolean
    address?: boolean
    amount?: boolean
    final_amount?: boolean
    transaction_id?: boolean
    status?: boolean
  }, ExtArgs["result"]["deposit_history"]>

  export type deposit_historySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    user_id?: boolean
    coin_id?: boolean
    chain_id?: boolean
    memo?: boolean
    address?: boolean
    amount?: boolean
    final_amount?: boolean
    transaction_id?: boolean
    status?: boolean
  }, ExtArgs["result"]["deposit_history"]>

  export type deposit_historySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    user_id?: boolean
    coin_id?: boolean
    chain_id?: boolean
    memo?: boolean
    address?: boolean
    amount?: boolean
    final_amount?: boolean
    transaction_id?: boolean
    status?: boolean
  }, ExtArgs["result"]["deposit_history"]>

  export type deposit_historySelectScalar = {
    id?: boolean
    date?: boolean
    user_id?: boolean
    coin_id?: boolean
    chain_id?: boolean
    memo?: boolean
    address?: boolean
    amount?: boolean
    final_amount?: boolean
    transaction_id?: boolean
    status?: boolean
  }

  export type deposit_historyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "date" | "user_id" | "coin_id" | "chain_id" | "memo" | "address" | "amount" | "final_amount" | "transaction_id" | "status", ExtArgs["result"]["deposit_history"]>

  export type $deposit_historyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "deposit_history"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      date: Date
      user_id: string
      coin_id: string
      chain_id: number
      memo: string
      address: string
      amount: Prisma.Decimal
      final_amount: Prisma.Decimal
      transaction_id: string
      status: $Enums.deposit_status | null
    }, ExtArgs["result"]["deposit_history"]>
    composites: {}
  }

  type deposit_historyGetPayload<S extends boolean | null | undefined | deposit_historyDefaultArgs> = $Result.GetResult<Prisma.$deposit_historyPayload, S>

  type deposit_historyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<deposit_historyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Deposit_historyCountAggregateInputType | true
    }

  export interface deposit_historyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['deposit_history'], meta: { name: 'deposit_history' } }
    /**
     * Find zero or one Deposit_history that matches the filter.
     * @param {deposit_historyFindUniqueArgs} args - Arguments to find a Deposit_history
     * @example
     * // Get one Deposit_history
     * const deposit_history = await prisma.deposit_history.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends deposit_historyFindUniqueArgs>(args: SelectSubset<T, deposit_historyFindUniqueArgs<ExtArgs>>): Prisma__deposit_historyClient<$Result.GetResult<Prisma.$deposit_historyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Deposit_history that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {deposit_historyFindUniqueOrThrowArgs} args - Arguments to find a Deposit_history
     * @example
     * // Get one Deposit_history
     * const deposit_history = await prisma.deposit_history.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends deposit_historyFindUniqueOrThrowArgs>(args: SelectSubset<T, deposit_historyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__deposit_historyClient<$Result.GetResult<Prisma.$deposit_historyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Deposit_history that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {deposit_historyFindFirstArgs} args - Arguments to find a Deposit_history
     * @example
     * // Get one Deposit_history
     * const deposit_history = await prisma.deposit_history.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends deposit_historyFindFirstArgs>(args?: SelectSubset<T, deposit_historyFindFirstArgs<ExtArgs>>): Prisma__deposit_historyClient<$Result.GetResult<Prisma.$deposit_historyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Deposit_history that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {deposit_historyFindFirstOrThrowArgs} args - Arguments to find a Deposit_history
     * @example
     * // Get one Deposit_history
     * const deposit_history = await prisma.deposit_history.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends deposit_historyFindFirstOrThrowArgs>(args?: SelectSubset<T, deposit_historyFindFirstOrThrowArgs<ExtArgs>>): Prisma__deposit_historyClient<$Result.GetResult<Prisma.$deposit_historyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Deposit_histories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {deposit_historyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Deposit_histories
     * const deposit_histories = await prisma.deposit_history.findMany()
     * 
     * // Get first 10 Deposit_histories
     * const deposit_histories = await prisma.deposit_history.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const deposit_historyWithIdOnly = await prisma.deposit_history.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends deposit_historyFindManyArgs>(args?: SelectSubset<T, deposit_historyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$deposit_historyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Deposit_history.
     * @param {deposit_historyCreateArgs} args - Arguments to create a Deposit_history.
     * @example
     * // Create one Deposit_history
     * const Deposit_history = await prisma.deposit_history.create({
     *   data: {
     *     // ... data to create a Deposit_history
     *   }
     * })
     * 
     */
    create<T extends deposit_historyCreateArgs>(args: SelectSubset<T, deposit_historyCreateArgs<ExtArgs>>): Prisma__deposit_historyClient<$Result.GetResult<Prisma.$deposit_historyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Deposit_histories.
     * @param {deposit_historyCreateManyArgs} args - Arguments to create many Deposit_histories.
     * @example
     * // Create many Deposit_histories
     * const deposit_history = await prisma.deposit_history.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends deposit_historyCreateManyArgs>(args?: SelectSubset<T, deposit_historyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Deposit_histories and returns the data saved in the database.
     * @param {deposit_historyCreateManyAndReturnArgs} args - Arguments to create many Deposit_histories.
     * @example
     * // Create many Deposit_histories
     * const deposit_history = await prisma.deposit_history.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Deposit_histories and only return the `id`
     * const deposit_historyWithIdOnly = await prisma.deposit_history.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends deposit_historyCreateManyAndReturnArgs>(args?: SelectSubset<T, deposit_historyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$deposit_historyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Deposit_history.
     * @param {deposit_historyDeleteArgs} args - Arguments to delete one Deposit_history.
     * @example
     * // Delete one Deposit_history
     * const Deposit_history = await prisma.deposit_history.delete({
     *   where: {
     *     // ... filter to delete one Deposit_history
     *   }
     * })
     * 
     */
    delete<T extends deposit_historyDeleteArgs>(args: SelectSubset<T, deposit_historyDeleteArgs<ExtArgs>>): Prisma__deposit_historyClient<$Result.GetResult<Prisma.$deposit_historyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Deposit_history.
     * @param {deposit_historyUpdateArgs} args - Arguments to update one Deposit_history.
     * @example
     * // Update one Deposit_history
     * const deposit_history = await prisma.deposit_history.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends deposit_historyUpdateArgs>(args: SelectSubset<T, deposit_historyUpdateArgs<ExtArgs>>): Prisma__deposit_historyClient<$Result.GetResult<Prisma.$deposit_historyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Deposit_histories.
     * @param {deposit_historyDeleteManyArgs} args - Arguments to filter Deposit_histories to delete.
     * @example
     * // Delete a few Deposit_histories
     * const { count } = await prisma.deposit_history.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends deposit_historyDeleteManyArgs>(args?: SelectSubset<T, deposit_historyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Deposit_histories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {deposit_historyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Deposit_histories
     * const deposit_history = await prisma.deposit_history.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends deposit_historyUpdateManyArgs>(args: SelectSubset<T, deposit_historyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Deposit_histories and returns the data updated in the database.
     * @param {deposit_historyUpdateManyAndReturnArgs} args - Arguments to update many Deposit_histories.
     * @example
     * // Update many Deposit_histories
     * const deposit_history = await prisma.deposit_history.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Deposit_histories and only return the `id`
     * const deposit_historyWithIdOnly = await prisma.deposit_history.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends deposit_historyUpdateManyAndReturnArgs>(args: SelectSubset<T, deposit_historyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$deposit_historyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Deposit_history.
     * @param {deposit_historyUpsertArgs} args - Arguments to update or create a Deposit_history.
     * @example
     * // Update or create a Deposit_history
     * const deposit_history = await prisma.deposit_history.upsert({
     *   create: {
     *     // ... data to create a Deposit_history
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Deposit_history we want to update
     *   }
     * })
     */
    upsert<T extends deposit_historyUpsertArgs>(args: SelectSubset<T, deposit_historyUpsertArgs<ExtArgs>>): Prisma__deposit_historyClient<$Result.GetResult<Prisma.$deposit_historyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Deposit_histories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {deposit_historyCountArgs} args - Arguments to filter Deposit_histories to count.
     * @example
     * // Count the number of Deposit_histories
     * const count = await prisma.deposit_history.count({
     *   where: {
     *     // ... the filter for the Deposit_histories we want to count
     *   }
     * })
    **/
    count<T extends deposit_historyCountArgs>(
      args?: Subset<T, deposit_historyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Deposit_historyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Deposit_history.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Deposit_historyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Deposit_historyAggregateArgs>(args: Subset<T, Deposit_historyAggregateArgs>): Prisma.PrismaPromise<GetDeposit_historyAggregateType<T>>

    /**
     * Group by Deposit_history.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {deposit_historyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends deposit_historyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: deposit_historyGroupByArgs['orderBy'] }
        : { orderBy?: deposit_historyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, deposit_historyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDeposit_historyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the deposit_history model
   */
  readonly fields: deposit_historyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for deposit_history.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__deposit_historyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the deposit_history model
   */
  interface deposit_historyFieldRefs {
    readonly id: FieldRef<"deposit_history", 'Int'>
    readonly date: FieldRef<"deposit_history", 'DateTime'>
    readonly user_id: FieldRef<"deposit_history", 'String'>
    readonly coin_id: FieldRef<"deposit_history", 'String'>
    readonly chain_id: FieldRef<"deposit_history", 'Int'>
    readonly memo: FieldRef<"deposit_history", 'String'>
    readonly address: FieldRef<"deposit_history", 'String'>
    readonly amount: FieldRef<"deposit_history", 'Decimal'>
    readonly final_amount: FieldRef<"deposit_history", 'Decimal'>
    readonly transaction_id: FieldRef<"deposit_history", 'String'>
    readonly status: FieldRef<"deposit_history", 'deposit_status'>
  }
    

  // Custom InputTypes
  /**
   * deposit_history findUnique
   */
  export type deposit_historyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the deposit_history
     */
    select?: deposit_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the deposit_history
     */
    omit?: deposit_historyOmit<ExtArgs> | null
    /**
     * Filter, which deposit_history to fetch.
     */
    where: deposit_historyWhereUniqueInput
  }

  /**
   * deposit_history findUniqueOrThrow
   */
  export type deposit_historyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the deposit_history
     */
    select?: deposit_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the deposit_history
     */
    omit?: deposit_historyOmit<ExtArgs> | null
    /**
     * Filter, which deposit_history to fetch.
     */
    where: deposit_historyWhereUniqueInput
  }

  /**
   * deposit_history findFirst
   */
  export type deposit_historyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the deposit_history
     */
    select?: deposit_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the deposit_history
     */
    omit?: deposit_historyOmit<ExtArgs> | null
    /**
     * Filter, which deposit_history to fetch.
     */
    where?: deposit_historyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of deposit_histories to fetch.
     */
    orderBy?: deposit_historyOrderByWithRelationInput | deposit_historyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for deposit_histories.
     */
    cursor?: deposit_historyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` deposit_histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` deposit_histories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of deposit_histories.
     */
    distinct?: Deposit_historyScalarFieldEnum | Deposit_historyScalarFieldEnum[]
  }

  /**
   * deposit_history findFirstOrThrow
   */
  export type deposit_historyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the deposit_history
     */
    select?: deposit_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the deposit_history
     */
    omit?: deposit_historyOmit<ExtArgs> | null
    /**
     * Filter, which deposit_history to fetch.
     */
    where?: deposit_historyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of deposit_histories to fetch.
     */
    orderBy?: deposit_historyOrderByWithRelationInput | deposit_historyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for deposit_histories.
     */
    cursor?: deposit_historyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` deposit_histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` deposit_histories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of deposit_histories.
     */
    distinct?: Deposit_historyScalarFieldEnum | Deposit_historyScalarFieldEnum[]
  }

  /**
   * deposit_history findMany
   */
  export type deposit_historyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the deposit_history
     */
    select?: deposit_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the deposit_history
     */
    omit?: deposit_historyOmit<ExtArgs> | null
    /**
     * Filter, which deposit_histories to fetch.
     */
    where?: deposit_historyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of deposit_histories to fetch.
     */
    orderBy?: deposit_historyOrderByWithRelationInput | deposit_historyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing deposit_histories.
     */
    cursor?: deposit_historyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` deposit_histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` deposit_histories.
     */
    skip?: number
    distinct?: Deposit_historyScalarFieldEnum | Deposit_historyScalarFieldEnum[]
  }

  /**
   * deposit_history create
   */
  export type deposit_historyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the deposit_history
     */
    select?: deposit_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the deposit_history
     */
    omit?: deposit_historyOmit<ExtArgs> | null
    /**
     * The data needed to create a deposit_history.
     */
    data: XOR<deposit_historyCreateInput, deposit_historyUncheckedCreateInput>
  }

  /**
   * deposit_history createMany
   */
  export type deposit_historyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many deposit_histories.
     */
    data: deposit_historyCreateManyInput | deposit_historyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * deposit_history createManyAndReturn
   */
  export type deposit_historyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the deposit_history
     */
    select?: deposit_historySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the deposit_history
     */
    omit?: deposit_historyOmit<ExtArgs> | null
    /**
     * The data used to create many deposit_histories.
     */
    data: deposit_historyCreateManyInput | deposit_historyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * deposit_history update
   */
  export type deposit_historyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the deposit_history
     */
    select?: deposit_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the deposit_history
     */
    omit?: deposit_historyOmit<ExtArgs> | null
    /**
     * The data needed to update a deposit_history.
     */
    data: XOR<deposit_historyUpdateInput, deposit_historyUncheckedUpdateInput>
    /**
     * Choose, which deposit_history to update.
     */
    where: deposit_historyWhereUniqueInput
  }

  /**
   * deposit_history updateMany
   */
  export type deposit_historyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update deposit_histories.
     */
    data: XOR<deposit_historyUpdateManyMutationInput, deposit_historyUncheckedUpdateManyInput>
    /**
     * Filter which deposit_histories to update
     */
    where?: deposit_historyWhereInput
    /**
     * Limit how many deposit_histories to update.
     */
    limit?: number
  }

  /**
   * deposit_history updateManyAndReturn
   */
  export type deposit_historyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the deposit_history
     */
    select?: deposit_historySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the deposit_history
     */
    omit?: deposit_historyOmit<ExtArgs> | null
    /**
     * The data used to update deposit_histories.
     */
    data: XOR<deposit_historyUpdateManyMutationInput, deposit_historyUncheckedUpdateManyInput>
    /**
     * Filter which deposit_histories to update
     */
    where?: deposit_historyWhereInput
    /**
     * Limit how many deposit_histories to update.
     */
    limit?: number
  }

  /**
   * deposit_history upsert
   */
  export type deposit_historyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the deposit_history
     */
    select?: deposit_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the deposit_history
     */
    omit?: deposit_historyOmit<ExtArgs> | null
    /**
     * The filter to search for the deposit_history to update in case it exists.
     */
    where: deposit_historyWhereUniqueInput
    /**
     * In case the deposit_history found by the `where` argument doesn't exist, create a new deposit_history with this data.
     */
    create: XOR<deposit_historyCreateInput, deposit_historyUncheckedCreateInput>
    /**
     * In case the deposit_history was found with the provided `where` argument, update it with this data.
     */
    update: XOR<deposit_historyUpdateInput, deposit_historyUncheckedUpdateInput>
  }

  /**
   * deposit_history delete
   */
  export type deposit_historyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the deposit_history
     */
    select?: deposit_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the deposit_history
     */
    omit?: deposit_historyOmit<ExtArgs> | null
    /**
     * Filter which deposit_history to delete.
     */
    where: deposit_historyWhereUniqueInput
  }

  /**
   * deposit_history deleteMany
   */
  export type deposit_historyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which deposit_histories to delete
     */
    where?: deposit_historyWhereInput
    /**
     * Limit how many deposit_histories to delete.
     */
    limit?: number
  }

  /**
   * deposit_history without action
   */
  export type deposit_historyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the deposit_history
     */
    select?: deposit_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the deposit_history
     */
    omit?: deposit_historyOmit<ExtArgs> | null
  }


  /**
   * Model trade_fee
   */

  export type AggregateTrade_fee = {
    _count: Trade_feeCountAggregateOutputType | null
    _avg: Trade_feeAvgAggregateOutputType | null
    _sum: Trade_feeSumAggregateOutputType | null
    _min: Trade_feeMinAggregateOutputType | null
    _max: Trade_feeMaxAggregateOutputType | null
  }

  export type Trade_feeAvgAggregateOutputType = {
    id: number | null
    pair_id: number | null
    amount: Decimal | null
    fee: Decimal | null
  }

  export type Trade_feeSumAggregateOutputType = {
    id: number | null
    pair_id: number | null
    amount: Decimal | null
    fee: Decimal | null
  }

  export type Trade_feeMinAggregateOutputType = {
    id: number | null
    order_id: string | null
    user_id: string | null
    pair_id: number | null
    currency_id: string | null
    amount: Decimal | null
    fee: Decimal | null
    created_at: Date | null
  }

  export type Trade_feeMaxAggregateOutputType = {
    id: number | null
    order_id: string | null
    user_id: string | null
    pair_id: number | null
    currency_id: string | null
    amount: Decimal | null
    fee: Decimal | null
    created_at: Date | null
  }

  export type Trade_feeCountAggregateOutputType = {
    id: number
    order_id: number
    user_id: number
    pair_id: number
    currency_id: number
    amount: number
    fee: number
    created_at: number
    _all: number
  }


  export type Trade_feeAvgAggregateInputType = {
    id?: true
    pair_id?: true
    amount?: true
    fee?: true
  }

  export type Trade_feeSumAggregateInputType = {
    id?: true
    pair_id?: true
    amount?: true
    fee?: true
  }

  export type Trade_feeMinAggregateInputType = {
    id?: true
    order_id?: true
    user_id?: true
    pair_id?: true
    currency_id?: true
    amount?: true
    fee?: true
    created_at?: true
  }

  export type Trade_feeMaxAggregateInputType = {
    id?: true
    order_id?: true
    user_id?: true
    pair_id?: true
    currency_id?: true
    amount?: true
    fee?: true
    created_at?: true
  }

  export type Trade_feeCountAggregateInputType = {
    id?: true
    order_id?: true
    user_id?: true
    pair_id?: true
    currency_id?: true
    amount?: true
    fee?: true
    created_at?: true
    _all?: true
  }

  export type Trade_feeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which trade_fee to aggregate.
     */
    where?: trade_feeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of trade_fees to fetch.
     */
    orderBy?: trade_feeOrderByWithRelationInput | trade_feeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: trade_feeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` trade_fees from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` trade_fees.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned trade_fees
    **/
    _count?: true | Trade_feeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Trade_feeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Trade_feeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Trade_feeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Trade_feeMaxAggregateInputType
  }

  export type GetTrade_feeAggregateType<T extends Trade_feeAggregateArgs> = {
        [P in keyof T & keyof AggregateTrade_fee]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTrade_fee[P]>
      : GetScalarType<T[P], AggregateTrade_fee[P]>
  }




  export type trade_feeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: trade_feeWhereInput
    orderBy?: trade_feeOrderByWithAggregationInput | trade_feeOrderByWithAggregationInput[]
    by: Trade_feeScalarFieldEnum[] | Trade_feeScalarFieldEnum
    having?: trade_feeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Trade_feeCountAggregateInputType | true
    _avg?: Trade_feeAvgAggregateInputType
    _sum?: Trade_feeSumAggregateInputType
    _min?: Trade_feeMinAggregateInputType
    _max?: Trade_feeMaxAggregateInputType
  }

  export type Trade_feeGroupByOutputType = {
    id: number
    order_id: string
    user_id: string
    pair_id: number
    currency_id: string
    amount: Decimal
    fee: Decimal
    created_at: Date
    _count: Trade_feeCountAggregateOutputType | null
    _avg: Trade_feeAvgAggregateOutputType | null
    _sum: Trade_feeSumAggregateOutputType | null
    _min: Trade_feeMinAggregateOutputType | null
    _max: Trade_feeMaxAggregateOutputType | null
  }

  type GetTrade_feeGroupByPayload<T extends trade_feeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Trade_feeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Trade_feeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Trade_feeGroupByOutputType[P]>
            : GetScalarType<T[P], Trade_feeGroupByOutputType[P]>
        }
      >
    >


  export type trade_feeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    order_id?: boolean
    user_id?: boolean
    pair_id?: boolean
    currency_id?: boolean
    amount?: boolean
    fee?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["trade_fee"]>

  export type trade_feeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    order_id?: boolean
    user_id?: boolean
    pair_id?: boolean
    currency_id?: boolean
    amount?: boolean
    fee?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["trade_fee"]>

  export type trade_feeSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    order_id?: boolean
    user_id?: boolean
    pair_id?: boolean
    currency_id?: boolean
    amount?: boolean
    fee?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["trade_fee"]>

  export type trade_feeSelectScalar = {
    id?: boolean
    order_id?: boolean
    user_id?: boolean
    pair_id?: boolean
    currency_id?: boolean
    amount?: boolean
    fee?: boolean
    created_at?: boolean
  }

  export type trade_feeOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "order_id" | "user_id" | "pair_id" | "currency_id" | "amount" | "fee" | "created_at", ExtArgs["result"]["trade_fee"]>

  export type $trade_feePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "trade_fee"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      order_id: string
      user_id: string
      pair_id: number
      currency_id: string
      amount: Prisma.Decimal
      fee: Prisma.Decimal
      created_at: Date
    }, ExtArgs["result"]["trade_fee"]>
    composites: {}
  }

  type trade_feeGetPayload<S extends boolean | null | undefined | trade_feeDefaultArgs> = $Result.GetResult<Prisma.$trade_feePayload, S>

  type trade_feeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<trade_feeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Trade_feeCountAggregateInputType | true
    }

  export interface trade_feeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['trade_fee'], meta: { name: 'trade_fee' } }
    /**
     * Find zero or one Trade_fee that matches the filter.
     * @param {trade_feeFindUniqueArgs} args - Arguments to find a Trade_fee
     * @example
     * // Get one Trade_fee
     * const trade_fee = await prisma.trade_fee.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends trade_feeFindUniqueArgs>(args: SelectSubset<T, trade_feeFindUniqueArgs<ExtArgs>>): Prisma__trade_feeClient<$Result.GetResult<Prisma.$trade_feePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Trade_fee that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {trade_feeFindUniqueOrThrowArgs} args - Arguments to find a Trade_fee
     * @example
     * // Get one Trade_fee
     * const trade_fee = await prisma.trade_fee.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends trade_feeFindUniqueOrThrowArgs>(args: SelectSubset<T, trade_feeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__trade_feeClient<$Result.GetResult<Prisma.$trade_feePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Trade_fee that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trade_feeFindFirstArgs} args - Arguments to find a Trade_fee
     * @example
     * // Get one Trade_fee
     * const trade_fee = await prisma.trade_fee.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends trade_feeFindFirstArgs>(args?: SelectSubset<T, trade_feeFindFirstArgs<ExtArgs>>): Prisma__trade_feeClient<$Result.GetResult<Prisma.$trade_feePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Trade_fee that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trade_feeFindFirstOrThrowArgs} args - Arguments to find a Trade_fee
     * @example
     * // Get one Trade_fee
     * const trade_fee = await prisma.trade_fee.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends trade_feeFindFirstOrThrowArgs>(args?: SelectSubset<T, trade_feeFindFirstOrThrowArgs<ExtArgs>>): Prisma__trade_feeClient<$Result.GetResult<Prisma.$trade_feePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Trade_fees that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trade_feeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Trade_fees
     * const trade_fees = await prisma.trade_fee.findMany()
     * 
     * // Get first 10 Trade_fees
     * const trade_fees = await prisma.trade_fee.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const trade_feeWithIdOnly = await prisma.trade_fee.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends trade_feeFindManyArgs>(args?: SelectSubset<T, trade_feeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$trade_feePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Trade_fee.
     * @param {trade_feeCreateArgs} args - Arguments to create a Trade_fee.
     * @example
     * // Create one Trade_fee
     * const Trade_fee = await prisma.trade_fee.create({
     *   data: {
     *     // ... data to create a Trade_fee
     *   }
     * })
     * 
     */
    create<T extends trade_feeCreateArgs>(args: SelectSubset<T, trade_feeCreateArgs<ExtArgs>>): Prisma__trade_feeClient<$Result.GetResult<Prisma.$trade_feePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Trade_fees.
     * @param {trade_feeCreateManyArgs} args - Arguments to create many Trade_fees.
     * @example
     * // Create many Trade_fees
     * const trade_fee = await prisma.trade_fee.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends trade_feeCreateManyArgs>(args?: SelectSubset<T, trade_feeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Trade_fees and returns the data saved in the database.
     * @param {trade_feeCreateManyAndReturnArgs} args - Arguments to create many Trade_fees.
     * @example
     * // Create many Trade_fees
     * const trade_fee = await prisma.trade_fee.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Trade_fees and only return the `id`
     * const trade_feeWithIdOnly = await prisma.trade_fee.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends trade_feeCreateManyAndReturnArgs>(args?: SelectSubset<T, trade_feeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$trade_feePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Trade_fee.
     * @param {trade_feeDeleteArgs} args - Arguments to delete one Trade_fee.
     * @example
     * // Delete one Trade_fee
     * const Trade_fee = await prisma.trade_fee.delete({
     *   where: {
     *     // ... filter to delete one Trade_fee
     *   }
     * })
     * 
     */
    delete<T extends trade_feeDeleteArgs>(args: SelectSubset<T, trade_feeDeleteArgs<ExtArgs>>): Prisma__trade_feeClient<$Result.GetResult<Prisma.$trade_feePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Trade_fee.
     * @param {trade_feeUpdateArgs} args - Arguments to update one Trade_fee.
     * @example
     * // Update one Trade_fee
     * const trade_fee = await prisma.trade_fee.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends trade_feeUpdateArgs>(args: SelectSubset<T, trade_feeUpdateArgs<ExtArgs>>): Prisma__trade_feeClient<$Result.GetResult<Prisma.$trade_feePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Trade_fees.
     * @param {trade_feeDeleteManyArgs} args - Arguments to filter Trade_fees to delete.
     * @example
     * // Delete a few Trade_fees
     * const { count } = await prisma.trade_fee.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends trade_feeDeleteManyArgs>(args?: SelectSubset<T, trade_feeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Trade_fees.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trade_feeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Trade_fees
     * const trade_fee = await prisma.trade_fee.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends trade_feeUpdateManyArgs>(args: SelectSubset<T, trade_feeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Trade_fees and returns the data updated in the database.
     * @param {trade_feeUpdateManyAndReturnArgs} args - Arguments to update many Trade_fees.
     * @example
     * // Update many Trade_fees
     * const trade_fee = await prisma.trade_fee.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Trade_fees and only return the `id`
     * const trade_feeWithIdOnly = await prisma.trade_fee.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends trade_feeUpdateManyAndReturnArgs>(args: SelectSubset<T, trade_feeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$trade_feePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Trade_fee.
     * @param {trade_feeUpsertArgs} args - Arguments to update or create a Trade_fee.
     * @example
     * // Update or create a Trade_fee
     * const trade_fee = await prisma.trade_fee.upsert({
     *   create: {
     *     // ... data to create a Trade_fee
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Trade_fee we want to update
     *   }
     * })
     */
    upsert<T extends trade_feeUpsertArgs>(args: SelectSubset<T, trade_feeUpsertArgs<ExtArgs>>): Prisma__trade_feeClient<$Result.GetResult<Prisma.$trade_feePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Trade_fees.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trade_feeCountArgs} args - Arguments to filter Trade_fees to count.
     * @example
     * // Count the number of Trade_fees
     * const count = await prisma.trade_fee.count({
     *   where: {
     *     // ... the filter for the Trade_fees we want to count
     *   }
     * })
    **/
    count<T extends trade_feeCountArgs>(
      args?: Subset<T, trade_feeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Trade_feeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Trade_fee.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Trade_feeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Trade_feeAggregateArgs>(args: Subset<T, Trade_feeAggregateArgs>): Prisma.PrismaPromise<GetTrade_feeAggregateType<T>>

    /**
     * Group by Trade_fee.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {trade_feeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends trade_feeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: trade_feeGroupByArgs['orderBy'] }
        : { orderBy?: trade_feeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, trade_feeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTrade_feeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the trade_fee model
   */
  readonly fields: trade_feeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for trade_fee.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__trade_feeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the trade_fee model
   */
  interface trade_feeFieldRefs {
    readonly id: FieldRef<"trade_fee", 'Int'>
    readonly order_id: FieldRef<"trade_fee", 'String'>
    readonly user_id: FieldRef<"trade_fee", 'String'>
    readonly pair_id: FieldRef<"trade_fee", 'Int'>
    readonly currency_id: FieldRef<"trade_fee", 'String'>
    readonly amount: FieldRef<"trade_fee", 'Decimal'>
    readonly fee: FieldRef<"trade_fee", 'Decimal'>
    readonly created_at: FieldRef<"trade_fee", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * trade_fee findUnique
   */
  export type trade_feeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trade_fee
     */
    select?: trade_feeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trade_fee
     */
    omit?: trade_feeOmit<ExtArgs> | null
    /**
     * Filter, which trade_fee to fetch.
     */
    where: trade_feeWhereUniqueInput
  }

  /**
   * trade_fee findUniqueOrThrow
   */
  export type trade_feeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trade_fee
     */
    select?: trade_feeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trade_fee
     */
    omit?: trade_feeOmit<ExtArgs> | null
    /**
     * Filter, which trade_fee to fetch.
     */
    where: trade_feeWhereUniqueInput
  }

  /**
   * trade_fee findFirst
   */
  export type trade_feeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trade_fee
     */
    select?: trade_feeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trade_fee
     */
    omit?: trade_feeOmit<ExtArgs> | null
    /**
     * Filter, which trade_fee to fetch.
     */
    where?: trade_feeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of trade_fees to fetch.
     */
    orderBy?: trade_feeOrderByWithRelationInput | trade_feeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for trade_fees.
     */
    cursor?: trade_feeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` trade_fees from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` trade_fees.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of trade_fees.
     */
    distinct?: Trade_feeScalarFieldEnum | Trade_feeScalarFieldEnum[]
  }

  /**
   * trade_fee findFirstOrThrow
   */
  export type trade_feeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trade_fee
     */
    select?: trade_feeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trade_fee
     */
    omit?: trade_feeOmit<ExtArgs> | null
    /**
     * Filter, which trade_fee to fetch.
     */
    where?: trade_feeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of trade_fees to fetch.
     */
    orderBy?: trade_feeOrderByWithRelationInput | trade_feeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for trade_fees.
     */
    cursor?: trade_feeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` trade_fees from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` trade_fees.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of trade_fees.
     */
    distinct?: Trade_feeScalarFieldEnum | Trade_feeScalarFieldEnum[]
  }

  /**
   * trade_fee findMany
   */
  export type trade_feeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trade_fee
     */
    select?: trade_feeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trade_fee
     */
    omit?: trade_feeOmit<ExtArgs> | null
    /**
     * Filter, which trade_fees to fetch.
     */
    where?: trade_feeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of trade_fees to fetch.
     */
    orderBy?: trade_feeOrderByWithRelationInput | trade_feeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing trade_fees.
     */
    cursor?: trade_feeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` trade_fees from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` trade_fees.
     */
    skip?: number
    distinct?: Trade_feeScalarFieldEnum | Trade_feeScalarFieldEnum[]
  }

  /**
   * trade_fee create
   */
  export type trade_feeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trade_fee
     */
    select?: trade_feeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trade_fee
     */
    omit?: trade_feeOmit<ExtArgs> | null
    /**
     * The data needed to create a trade_fee.
     */
    data: XOR<trade_feeCreateInput, trade_feeUncheckedCreateInput>
  }

  /**
   * trade_fee createMany
   */
  export type trade_feeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many trade_fees.
     */
    data: trade_feeCreateManyInput | trade_feeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * trade_fee createManyAndReturn
   */
  export type trade_feeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trade_fee
     */
    select?: trade_feeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the trade_fee
     */
    omit?: trade_feeOmit<ExtArgs> | null
    /**
     * The data used to create many trade_fees.
     */
    data: trade_feeCreateManyInput | trade_feeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * trade_fee update
   */
  export type trade_feeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trade_fee
     */
    select?: trade_feeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trade_fee
     */
    omit?: trade_feeOmit<ExtArgs> | null
    /**
     * The data needed to update a trade_fee.
     */
    data: XOR<trade_feeUpdateInput, trade_feeUncheckedUpdateInput>
    /**
     * Choose, which trade_fee to update.
     */
    where: trade_feeWhereUniqueInput
  }

  /**
   * trade_fee updateMany
   */
  export type trade_feeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update trade_fees.
     */
    data: XOR<trade_feeUpdateManyMutationInput, trade_feeUncheckedUpdateManyInput>
    /**
     * Filter which trade_fees to update
     */
    where?: trade_feeWhereInput
    /**
     * Limit how many trade_fees to update.
     */
    limit?: number
  }

  /**
   * trade_fee updateManyAndReturn
   */
  export type trade_feeUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trade_fee
     */
    select?: trade_feeSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the trade_fee
     */
    omit?: trade_feeOmit<ExtArgs> | null
    /**
     * The data used to update trade_fees.
     */
    data: XOR<trade_feeUpdateManyMutationInput, trade_feeUncheckedUpdateManyInput>
    /**
     * Filter which trade_fees to update
     */
    where?: trade_feeWhereInput
    /**
     * Limit how many trade_fees to update.
     */
    limit?: number
  }

  /**
   * trade_fee upsert
   */
  export type trade_feeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trade_fee
     */
    select?: trade_feeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trade_fee
     */
    omit?: trade_feeOmit<ExtArgs> | null
    /**
     * The filter to search for the trade_fee to update in case it exists.
     */
    where: trade_feeWhereUniqueInput
    /**
     * In case the trade_fee found by the `where` argument doesn't exist, create a new trade_fee with this data.
     */
    create: XOR<trade_feeCreateInput, trade_feeUncheckedCreateInput>
    /**
     * In case the trade_fee was found with the provided `where` argument, update it with this data.
     */
    update: XOR<trade_feeUpdateInput, trade_feeUncheckedUpdateInput>
  }

  /**
   * trade_fee delete
   */
  export type trade_feeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trade_fee
     */
    select?: trade_feeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trade_fee
     */
    omit?: trade_feeOmit<ExtArgs> | null
    /**
     * Filter which trade_fee to delete.
     */
    where: trade_feeWhereUniqueInput
  }

  /**
   * trade_fee deleteMany
   */
  export type trade_feeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which trade_fees to delete
     */
    where?: trade_feeWhereInput
    /**
     * Limit how many trade_fees to delete.
     */
    limit?: number
  }

  /**
   * trade_fee without action
   */
  export type trade_feeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the trade_fee
     */
    select?: trade_feeSelect<ExtArgs> | null
    /**
     * Omit specific fields from the trade_fee
     */
    omit?: trade_feeOmit<ExtArgs> | null
  }


  /**
   * Model user_wallet
   */

  export type AggregateUser_wallet = {
    _count: User_walletCountAggregateOutputType | null
    _avg: User_walletAvgAggregateOutputType | null
    _sum: User_walletSumAggregateOutputType | null
    _min: User_walletMinAggregateOutputType | null
    _max: User_walletMaxAggregateOutputType | null
  }

  export type User_walletAvgAggregateOutputType = {
    id: number | null
    chain_id: number | null
  }

  export type User_walletSumAggregateOutputType = {
    id: number | null
    chain_id: number | null
  }

  export type User_walletMinAggregateOutputType = {
    id: number | null
    user_id: string | null
    chain_id: number | null
    evm_compatible: $Enums.evm_enum | null
    memo: string | null
    address: string | null
  }

  export type User_walletMaxAggregateOutputType = {
    id: number | null
    user_id: string | null
    chain_id: number | null
    evm_compatible: $Enums.evm_enum | null
    memo: string | null
    address: string | null
  }

  export type User_walletCountAggregateOutputType = {
    id: number
    user_id: number
    chain_id: number
    evm_compatible: number
    memo: number
    address: number
    _all: number
  }


  export type User_walletAvgAggregateInputType = {
    id?: true
    chain_id?: true
  }

  export type User_walletSumAggregateInputType = {
    id?: true
    chain_id?: true
  }

  export type User_walletMinAggregateInputType = {
    id?: true
    user_id?: true
    chain_id?: true
    evm_compatible?: true
    memo?: true
    address?: true
  }

  export type User_walletMaxAggregateInputType = {
    id?: true
    user_id?: true
    chain_id?: true
    evm_compatible?: true
    memo?: true
    address?: true
  }

  export type User_walletCountAggregateInputType = {
    id?: true
    user_id?: true
    chain_id?: true
    evm_compatible?: true
    memo?: true
    address?: true
    _all?: true
  }

  export type User_walletAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which user_wallet to aggregate.
     */
    where?: user_walletWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of user_wallets to fetch.
     */
    orderBy?: user_walletOrderByWithRelationInput | user_walletOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: user_walletWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` user_wallets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` user_wallets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned user_wallets
    **/
    _count?: true | User_walletCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: User_walletAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: User_walletSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: User_walletMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: User_walletMaxAggregateInputType
  }

  export type GetUser_walletAggregateType<T extends User_walletAggregateArgs> = {
        [P in keyof T & keyof AggregateUser_wallet]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser_wallet[P]>
      : GetScalarType<T[P], AggregateUser_wallet[P]>
  }




  export type user_walletGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: user_walletWhereInput
    orderBy?: user_walletOrderByWithAggregationInput | user_walletOrderByWithAggregationInput[]
    by: User_walletScalarFieldEnum[] | User_walletScalarFieldEnum
    having?: user_walletScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: User_walletCountAggregateInputType | true
    _avg?: User_walletAvgAggregateInputType
    _sum?: User_walletSumAggregateInputType
    _min?: User_walletMinAggregateInputType
    _max?: User_walletMaxAggregateInputType
  }

  export type User_walletGroupByOutputType = {
    id: number
    user_id: string
    chain_id: number
    evm_compatible: $Enums.evm_enum
    memo: string
    address: string
    _count: User_walletCountAggregateOutputType | null
    _avg: User_walletAvgAggregateOutputType | null
    _sum: User_walletSumAggregateOutputType | null
    _min: User_walletMinAggregateOutputType | null
    _max: User_walletMaxAggregateOutputType | null
  }

  type GetUser_walletGroupByPayload<T extends user_walletGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<User_walletGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof User_walletGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], User_walletGroupByOutputType[P]>
            : GetScalarType<T[P], User_walletGroupByOutputType[P]>
        }
      >
    >


  export type user_walletSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    chain_id?: boolean
    evm_compatible?: boolean
    memo?: boolean
    address?: boolean
  }, ExtArgs["result"]["user_wallet"]>

  export type user_walletSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    chain_id?: boolean
    evm_compatible?: boolean
    memo?: boolean
    address?: boolean
  }, ExtArgs["result"]["user_wallet"]>

  export type user_walletSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    chain_id?: boolean
    evm_compatible?: boolean
    memo?: boolean
    address?: boolean
  }, ExtArgs["result"]["user_wallet"]>

  export type user_walletSelectScalar = {
    id?: boolean
    user_id?: boolean
    chain_id?: boolean
    evm_compatible?: boolean
    memo?: boolean
    address?: boolean
  }

  export type user_walletOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "chain_id" | "evm_compatible" | "memo" | "address", ExtArgs["result"]["user_wallet"]>

  export type $user_walletPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "user_wallet"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      user_id: string
      chain_id: number
      evm_compatible: $Enums.evm_enum
      memo: string
      address: string
    }, ExtArgs["result"]["user_wallet"]>
    composites: {}
  }

  type user_walletGetPayload<S extends boolean | null | undefined | user_walletDefaultArgs> = $Result.GetResult<Prisma.$user_walletPayload, S>

  type user_walletCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<user_walletFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: User_walletCountAggregateInputType | true
    }

  export interface user_walletDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['user_wallet'], meta: { name: 'user_wallet' } }
    /**
     * Find zero or one User_wallet that matches the filter.
     * @param {user_walletFindUniqueArgs} args - Arguments to find a User_wallet
     * @example
     * // Get one User_wallet
     * const user_wallet = await prisma.user_wallet.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends user_walletFindUniqueArgs>(args: SelectSubset<T, user_walletFindUniqueArgs<ExtArgs>>): Prisma__user_walletClient<$Result.GetResult<Prisma.$user_walletPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User_wallet that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {user_walletFindUniqueOrThrowArgs} args - Arguments to find a User_wallet
     * @example
     * // Get one User_wallet
     * const user_wallet = await prisma.user_wallet.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends user_walletFindUniqueOrThrowArgs>(args: SelectSubset<T, user_walletFindUniqueOrThrowArgs<ExtArgs>>): Prisma__user_walletClient<$Result.GetResult<Prisma.$user_walletPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User_wallet that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_walletFindFirstArgs} args - Arguments to find a User_wallet
     * @example
     * // Get one User_wallet
     * const user_wallet = await prisma.user_wallet.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends user_walletFindFirstArgs>(args?: SelectSubset<T, user_walletFindFirstArgs<ExtArgs>>): Prisma__user_walletClient<$Result.GetResult<Prisma.$user_walletPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User_wallet that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_walletFindFirstOrThrowArgs} args - Arguments to find a User_wallet
     * @example
     * // Get one User_wallet
     * const user_wallet = await prisma.user_wallet.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends user_walletFindFirstOrThrowArgs>(args?: SelectSubset<T, user_walletFindFirstOrThrowArgs<ExtArgs>>): Prisma__user_walletClient<$Result.GetResult<Prisma.$user_walletPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more User_wallets that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_walletFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all User_wallets
     * const user_wallets = await prisma.user_wallet.findMany()
     * 
     * // Get first 10 User_wallets
     * const user_wallets = await prisma.user_wallet.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const user_walletWithIdOnly = await prisma.user_wallet.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends user_walletFindManyArgs>(args?: SelectSubset<T, user_walletFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$user_walletPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User_wallet.
     * @param {user_walletCreateArgs} args - Arguments to create a User_wallet.
     * @example
     * // Create one User_wallet
     * const User_wallet = await prisma.user_wallet.create({
     *   data: {
     *     // ... data to create a User_wallet
     *   }
     * })
     * 
     */
    create<T extends user_walletCreateArgs>(args: SelectSubset<T, user_walletCreateArgs<ExtArgs>>): Prisma__user_walletClient<$Result.GetResult<Prisma.$user_walletPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many User_wallets.
     * @param {user_walletCreateManyArgs} args - Arguments to create many User_wallets.
     * @example
     * // Create many User_wallets
     * const user_wallet = await prisma.user_wallet.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends user_walletCreateManyArgs>(args?: SelectSubset<T, user_walletCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many User_wallets and returns the data saved in the database.
     * @param {user_walletCreateManyAndReturnArgs} args - Arguments to create many User_wallets.
     * @example
     * // Create many User_wallets
     * const user_wallet = await prisma.user_wallet.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many User_wallets and only return the `id`
     * const user_walletWithIdOnly = await prisma.user_wallet.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends user_walletCreateManyAndReturnArgs>(args?: SelectSubset<T, user_walletCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$user_walletPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User_wallet.
     * @param {user_walletDeleteArgs} args - Arguments to delete one User_wallet.
     * @example
     * // Delete one User_wallet
     * const User_wallet = await prisma.user_wallet.delete({
     *   where: {
     *     // ... filter to delete one User_wallet
     *   }
     * })
     * 
     */
    delete<T extends user_walletDeleteArgs>(args: SelectSubset<T, user_walletDeleteArgs<ExtArgs>>): Prisma__user_walletClient<$Result.GetResult<Prisma.$user_walletPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User_wallet.
     * @param {user_walletUpdateArgs} args - Arguments to update one User_wallet.
     * @example
     * // Update one User_wallet
     * const user_wallet = await prisma.user_wallet.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends user_walletUpdateArgs>(args: SelectSubset<T, user_walletUpdateArgs<ExtArgs>>): Prisma__user_walletClient<$Result.GetResult<Prisma.$user_walletPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more User_wallets.
     * @param {user_walletDeleteManyArgs} args - Arguments to filter User_wallets to delete.
     * @example
     * // Delete a few User_wallets
     * const { count } = await prisma.user_wallet.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends user_walletDeleteManyArgs>(args?: SelectSubset<T, user_walletDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more User_wallets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_walletUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many User_wallets
     * const user_wallet = await prisma.user_wallet.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends user_walletUpdateManyArgs>(args: SelectSubset<T, user_walletUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more User_wallets and returns the data updated in the database.
     * @param {user_walletUpdateManyAndReturnArgs} args - Arguments to update many User_wallets.
     * @example
     * // Update many User_wallets
     * const user_wallet = await prisma.user_wallet.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more User_wallets and only return the `id`
     * const user_walletWithIdOnly = await prisma.user_wallet.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends user_walletUpdateManyAndReturnArgs>(args: SelectSubset<T, user_walletUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$user_walletPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User_wallet.
     * @param {user_walletUpsertArgs} args - Arguments to update or create a User_wallet.
     * @example
     * // Update or create a User_wallet
     * const user_wallet = await prisma.user_wallet.upsert({
     *   create: {
     *     // ... data to create a User_wallet
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User_wallet we want to update
     *   }
     * })
     */
    upsert<T extends user_walletUpsertArgs>(args: SelectSubset<T, user_walletUpsertArgs<ExtArgs>>): Prisma__user_walletClient<$Result.GetResult<Prisma.$user_walletPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of User_wallets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_walletCountArgs} args - Arguments to filter User_wallets to count.
     * @example
     * // Count the number of User_wallets
     * const count = await prisma.user_wallet.count({
     *   where: {
     *     // ... the filter for the User_wallets we want to count
     *   }
     * })
    **/
    count<T extends user_walletCountArgs>(
      args?: Subset<T, user_walletCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], User_walletCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User_wallet.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {User_walletAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends User_walletAggregateArgs>(args: Subset<T, User_walletAggregateArgs>): Prisma.PrismaPromise<GetUser_walletAggregateType<T>>

    /**
     * Group by User_wallet.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_walletGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends user_walletGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: user_walletGroupByArgs['orderBy'] }
        : { orderBy?: user_walletGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, user_walletGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUser_walletGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the user_wallet model
   */
  readonly fields: user_walletFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for user_wallet.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__user_walletClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the user_wallet model
   */
  interface user_walletFieldRefs {
    readonly id: FieldRef<"user_wallet", 'Int'>
    readonly user_id: FieldRef<"user_wallet", 'String'>
    readonly chain_id: FieldRef<"user_wallet", 'Int'>
    readonly evm_compatible: FieldRef<"user_wallet", 'evm_enum'>
    readonly memo: FieldRef<"user_wallet", 'String'>
    readonly address: FieldRef<"user_wallet", 'String'>
  }
    

  // Custom InputTypes
  /**
   * user_wallet findUnique
   */
  export type user_walletFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_wallet
     */
    select?: user_walletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_wallet
     */
    omit?: user_walletOmit<ExtArgs> | null
    /**
     * Filter, which user_wallet to fetch.
     */
    where: user_walletWhereUniqueInput
  }

  /**
   * user_wallet findUniqueOrThrow
   */
  export type user_walletFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_wallet
     */
    select?: user_walletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_wallet
     */
    omit?: user_walletOmit<ExtArgs> | null
    /**
     * Filter, which user_wallet to fetch.
     */
    where: user_walletWhereUniqueInput
  }

  /**
   * user_wallet findFirst
   */
  export type user_walletFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_wallet
     */
    select?: user_walletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_wallet
     */
    omit?: user_walletOmit<ExtArgs> | null
    /**
     * Filter, which user_wallet to fetch.
     */
    where?: user_walletWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of user_wallets to fetch.
     */
    orderBy?: user_walletOrderByWithRelationInput | user_walletOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for user_wallets.
     */
    cursor?: user_walletWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` user_wallets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` user_wallets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of user_wallets.
     */
    distinct?: User_walletScalarFieldEnum | User_walletScalarFieldEnum[]
  }

  /**
   * user_wallet findFirstOrThrow
   */
  export type user_walletFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_wallet
     */
    select?: user_walletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_wallet
     */
    omit?: user_walletOmit<ExtArgs> | null
    /**
     * Filter, which user_wallet to fetch.
     */
    where?: user_walletWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of user_wallets to fetch.
     */
    orderBy?: user_walletOrderByWithRelationInput | user_walletOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for user_wallets.
     */
    cursor?: user_walletWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` user_wallets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` user_wallets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of user_wallets.
     */
    distinct?: User_walletScalarFieldEnum | User_walletScalarFieldEnum[]
  }

  /**
   * user_wallet findMany
   */
  export type user_walletFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_wallet
     */
    select?: user_walletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_wallet
     */
    omit?: user_walletOmit<ExtArgs> | null
    /**
     * Filter, which user_wallets to fetch.
     */
    where?: user_walletWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of user_wallets to fetch.
     */
    orderBy?: user_walletOrderByWithRelationInput | user_walletOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing user_wallets.
     */
    cursor?: user_walletWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` user_wallets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` user_wallets.
     */
    skip?: number
    distinct?: User_walletScalarFieldEnum | User_walletScalarFieldEnum[]
  }

  /**
   * user_wallet create
   */
  export type user_walletCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_wallet
     */
    select?: user_walletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_wallet
     */
    omit?: user_walletOmit<ExtArgs> | null
    /**
     * The data needed to create a user_wallet.
     */
    data: XOR<user_walletCreateInput, user_walletUncheckedCreateInput>
  }

  /**
   * user_wallet createMany
   */
  export type user_walletCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many user_wallets.
     */
    data: user_walletCreateManyInput | user_walletCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * user_wallet createManyAndReturn
   */
  export type user_walletCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_wallet
     */
    select?: user_walletSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the user_wallet
     */
    omit?: user_walletOmit<ExtArgs> | null
    /**
     * The data used to create many user_wallets.
     */
    data: user_walletCreateManyInput | user_walletCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * user_wallet update
   */
  export type user_walletUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_wallet
     */
    select?: user_walletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_wallet
     */
    omit?: user_walletOmit<ExtArgs> | null
    /**
     * The data needed to update a user_wallet.
     */
    data: XOR<user_walletUpdateInput, user_walletUncheckedUpdateInput>
    /**
     * Choose, which user_wallet to update.
     */
    where: user_walletWhereUniqueInput
  }

  /**
   * user_wallet updateMany
   */
  export type user_walletUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update user_wallets.
     */
    data: XOR<user_walletUpdateManyMutationInput, user_walletUncheckedUpdateManyInput>
    /**
     * Filter which user_wallets to update
     */
    where?: user_walletWhereInput
    /**
     * Limit how many user_wallets to update.
     */
    limit?: number
  }

  /**
   * user_wallet updateManyAndReturn
   */
  export type user_walletUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_wallet
     */
    select?: user_walletSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the user_wallet
     */
    omit?: user_walletOmit<ExtArgs> | null
    /**
     * The data used to update user_wallets.
     */
    data: XOR<user_walletUpdateManyMutationInput, user_walletUncheckedUpdateManyInput>
    /**
     * Filter which user_wallets to update
     */
    where?: user_walletWhereInput
    /**
     * Limit how many user_wallets to update.
     */
    limit?: number
  }

  /**
   * user_wallet upsert
   */
  export type user_walletUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_wallet
     */
    select?: user_walletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_wallet
     */
    omit?: user_walletOmit<ExtArgs> | null
    /**
     * The filter to search for the user_wallet to update in case it exists.
     */
    where: user_walletWhereUniqueInput
    /**
     * In case the user_wallet found by the `where` argument doesn't exist, create a new user_wallet with this data.
     */
    create: XOR<user_walletCreateInput, user_walletUncheckedCreateInput>
    /**
     * In case the user_wallet was found with the provided `where` argument, update it with this data.
     */
    update: XOR<user_walletUpdateInput, user_walletUncheckedUpdateInput>
  }

  /**
   * user_wallet delete
   */
  export type user_walletDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_wallet
     */
    select?: user_walletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_wallet
     */
    omit?: user_walletOmit<ExtArgs> | null
    /**
     * Filter which user_wallet to delete.
     */
    where: user_walletWhereUniqueInput
  }

  /**
   * user_wallet deleteMany
   */
  export type user_walletDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which user_wallets to delete
     */
    where?: user_walletWhereInput
    /**
     * Limit how many user_wallets to delete.
     */
    limit?: number
  }

  /**
   * user_wallet without action
   */
  export type user_walletDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_wallet
     */
    select?: user_walletSelect<ExtArgs> | null
    /**
     * Omit specific fields from the user_wallet
     */
    omit?: user_walletOmit<ExtArgs> | null
  }


  /**
   * Model users_transactions
   */

  export type AggregateUsers_transactions = {
    _count: Users_transactionsCountAggregateOutputType | null
    _avg: Users_transactionsAvgAggregateOutputType | null
    _sum: Users_transactionsSumAggregateOutputType | null
    _min: Users_transactionsMinAggregateOutputType | null
    _max: Users_transactionsMaxAggregateOutputType | null
  }

  export type Users_transactionsAvgAggregateOutputType = {
    id: number | null
    amount: Decimal | null
    opening: Decimal | null
    closing: Decimal | null
  }

  export type Users_transactionsSumAggregateOutputType = {
    id: number | null
    amount: Decimal | null
    opening: Decimal | null
    closing: Decimal | null
  }

  export type Users_transactionsMinAggregateOutputType = {
    id: number | null
    user_id: string | null
    coin_id: string | null
    amount: Decimal | null
    opening: Decimal | null
    closing: Decimal | null
    order_id: string | null
    type: $Enums.transaction_type | null
    remarks: $Enums.remarks_enum | null
    description: string | null
    date_time: Date | null
  }

  export type Users_transactionsMaxAggregateOutputType = {
    id: number | null
    user_id: string | null
    coin_id: string | null
    amount: Decimal | null
    opening: Decimal | null
    closing: Decimal | null
    order_id: string | null
    type: $Enums.transaction_type | null
    remarks: $Enums.remarks_enum | null
    description: string | null
    date_time: Date | null
  }

  export type Users_transactionsCountAggregateOutputType = {
    id: number
    user_id: number
    coin_id: number
    amount: number
    opening: number
    closing: number
    order_id: number
    type: number
    remarks: number
    description: number
    date_time: number
    _all: number
  }


  export type Users_transactionsAvgAggregateInputType = {
    id?: true
    amount?: true
    opening?: true
    closing?: true
  }

  export type Users_transactionsSumAggregateInputType = {
    id?: true
    amount?: true
    opening?: true
    closing?: true
  }

  export type Users_transactionsMinAggregateInputType = {
    id?: true
    user_id?: true
    coin_id?: true
    amount?: true
    opening?: true
    closing?: true
    order_id?: true
    type?: true
    remarks?: true
    description?: true
    date_time?: true
  }

  export type Users_transactionsMaxAggregateInputType = {
    id?: true
    user_id?: true
    coin_id?: true
    amount?: true
    opening?: true
    closing?: true
    order_id?: true
    type?: true
    remarks?: true
    description?: true
    date_time?: true
  }

  export type Users_transactionsCountAggregateInputType = {
    id?: true
    user_id?: true
    coin_id?: true
    amount?: true
    opening?: true
    closing?: true
    order_id?: true
    type?: true
    remarks?: true
    description?: true
    date_time?: true
    _all?: true
  }

  export type Users_transactionsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which users_transactions to aggregate.
     */
    where?: users_transactionsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users_transactions to fetch.
     */
    orderBy?: users_transactionsOrderByWithRelationInput | users_transactionsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: users_transactionsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users_transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users_transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned users_transactions
    **/
    _count?: true | Users_transactionsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Users_transactionsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Users_transactionsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Users_transactionsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Users_transactionsMaxAggregateInputType
  }

  export type GetUsers_transactionsAggregateType<T extends Users_transactionsAggregateArgs> = {
        [P in keyof T & keyof AggregateUsers_transactions]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsers_transactions[P]>
      : GetScalarType<T[P], AggregateUsers_transactions[P]>
  }




  export type users_transactionsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: users_transactionsWhereInput
    orderBy?: users_transactionsOrderByWithAggregationInput | users_transactionsOrderByWithAggregationInput[]
    by: Users_transactionsScalarFieldEnum[] | Users_transactionsScalarFieldEnum
    having?: users_transactionsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Users_transactionsCountAggregateInputType | true
    _avg?: Users_transactionsAvgAggregateInputType
    _sum?: Users_transactionsSumAggregateInputType
    _min?: Users_transactionsMinAggregateInputType
    _max?: Users_transactionsMaxAggregateInputType
  }

  export type Users_transactionsGroupByOutputType = {
    id: number
    user_id: string
    coin_id: string
    amount: Decimal
    opening: Decimal
    closing: Decimal
    order_id: string | null
    type: $Enums.transaction_type
    remarks: $Enums.remarks_enum
    description: string | null
    date_time: Date
    _count: Users_transactionsCountAggregateOutputType | null
    _avg: Users_transactionsAvgAggregateOutputType | null
    _sum: Users_transactionsSumAggregateOutputType | null
    _min: Users_transactionsMinAggregateOutputType | null
    _max: Users_transactionsMaxAggregateOutputType | null
  }

  type GetUsers_transactionsGroupByPayload<T extends users_transactionsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Users_transactionsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Users_transactionsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Users_transactionsGroupByOutputType[P]>
            : GetScalarType<T[P], Users_transactionsGroupByOutputType[P]>
        }
      >
    >


  export type users_transactionsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    coin_id?: boolean
    amount?: boolean
    opening?: boolean
    closing?: boolean
    order_id?: boolean
    type?: boolean
    remarks?: boolean
    description?: boolean
    date_time?: boolean
  }, ExtArgs["result"]["users_transactions"]>

  export type users_transactionsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    coin_id?: boolean
    amount?: boolean
    opening?: boolean
    closing?: boolean
    order_id?: boolean
    type?: boolean
    remarks?: boolean
    description?: boolean
    date_time?: boolean
  }, ExtArgs["result"]["users_transactions"]>

  export type users_transactionsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    coin_id?: boolean
    amount?: boolean
    opening?: boolean
    closing?: boolean
    order_id?: boolean
    type?: boolean
    remarks?: boolean
    description?: boolean
    date_time?: boolean
  }, ExtArgs["result"]["users_transactions"]>

  export type users_transactionsSelectScalar = {
    id?: boolean
    user_id?: boolean
    coin_id?: boolean
    amount?: boolean
    opening?: boolean
    closing?: boolean
    order_id?: boolean
    type?: boolean
    remarks?: boolean
    description?: boolean
    date_time?: boolean
  }

  export type users_transactionsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "coin_id" | "amount" | "opening" | "closing" | "order_id" | "type" | "remarks" | "description" | "date_time", ExtArgs["result"]["users_transactions"]>

  export type $users_transactionsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "users_transactions"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      user_id: string
      coin_id: string
      amount: Prisma.Decimal
      opening: Prisma.Decimal
      closing: Prisma.Decimal
      order_id: string | null
      type: $Enums.transaction_type
      remarks: $Enums.remarks_enum
      description: string | null
      date_time: Date
    }, ExtArgs["result"]["users_transactions"]>
    composites: {}
  }

  type users_transactionsGetPayload<S extends boolean | null | undefined | users_transactionsDefaultArgs> = $Result.GetResult<Prisma.$users_transactionsPayload, S>

  type users_transactionsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<users_transactionsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Users_transactionsCountAggregateInputType | true
    }

  export interface users_transactionsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['users_transactions'], meta: { name: 'users_transactions' } }
    /**
     * Find zero or one Users_transactions that matches the filter.
     * @param {users_transactionsFindUniqueArgs} args - Arguments to find a Users_transactions
     * @example
     * // Get one Users_transactions
     * const users_transactions = await prisma.users_transactions.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends users_transactionsFindUniqueArgs>(args: SelectSubset<T, users_transactionsFindUniqueArgs<ExtArgs>>): Prisma__users_transactionsClient<$Result.GetResult<Prisma.$users_transactionsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Users_transactions that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {users_transactionsFindUniqueOrThrowArgs} args - Arguments to find a Users_transactions
     * @example
     * // Get one Users_transactions
     * const users_transactions = await prisma.users_transactions.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends users_transactionsFindUniqueOrThrowArgs>(args: SelectSubset<T, users_transactionsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__users_transactionsClient<$Result.GetResult<Prisma.$users_transactionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Users_transactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {users_transactionsFindFirstArgs} args - Arguments to find a Users_transactions
     * @example
     * // Get one Users_transactions
     * const users_transactions = await prisma.users_transactions.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends users_transactionsFindFirstArgs>(args?: SelectSubset<T, users_transactionsFindFirstArgs<ExtArgs>>): Prisma__users_transactionsClient<$Result.GetResult<Prisma.$users_transactionsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Users_transactions that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {users_transactionsFindFirstOrThrowArgs} args - Arguments to find a Users_transactions
     * @example
     * // Get one Users_transactions
     * const users_transactions = await prisma.users_transactions.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends users_transactionsFindFirstOrThrowArgs>(args?: SelectSubset<T, users_transactionsFindFirstOrThrowArgs<ExtArgs>>): Prisma__users_transactionsClient<$Result.GetResult<Prisma.$users_transactionsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users_transactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {users_transactionsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users_transactions
     * const users_transactions = await prisma.users_transactions.findMany()
     * 
     * // Get first 10 Users_transactions
     * const users_transactions = await prisma.users_transactions.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const users_transactionsWithIdOnly = await prisma.users_transactions.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends users_transactionsFindManyArgs>(args?: SelectSubset<T, users_transactionsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$users_transactionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Users_transactions.
     * @param {users_transactionsCreateArgs} args - Arguments to create a Users_transactions.
     * @example
     * // Create one Users_transactions
     * const Users_transactions = await prisma.users_transactions.create({
     *   data: {
     *     // ... data to create a Users_transactions
     *   }
     * })
     * 
     */
    create<T extends users_transactionsCreateArgs>(args: SelectSubset<T, users_transactionsCreateArgs<ExtArgs>>): Prisma__users_transactionsClient<$Result.GetResult<Prisma.$users_transactionsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users_transactions.
     * @param {users_transactionsCreateManyArgs} args - Arguments to create many Users_transactions.
     * @example
     * // Create many Users_transactions
     * const users_transactions = await prisma.users_transactions.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends users_transactionsCreateManyArgs>(args?: SelectSubset<T, users_transactionsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users_transactions and returns the data saved in the database.
     * @param {users_transactionsCreateManyAndReturnArgs} args - Arguments to create many Users_transactions.
     * @example
     * // Create many Users_transactions
     * const users_transactions = await prisma.users_transactions.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users_transactions and only return the `id`
     * const users_transactionsWithIdOnly = await prisma.users_transactions.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends users_transactionsCreateManyAndReturnArgs>(args?: SelectSubset<T, users_transactionsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$users_transactionsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Users_transactions.
     * @param {users_transactionsDeleteArgs} args - Arguments to delete one Users_transactions.
     * @example
     * // Delete one Users_transactions
     * const Users_transactions = await prisma.users_transactions.delete({
     *   where: {
     *     // ... filter to delete one Users_transactions
     *   }
     * })
     * 
     */
    delete<T extends users_transactionsDeleteArgs>(args: SelectSubset<T, users_transactionsDeleteArgs<ExtArgs>>): Prisma__users_transactionsClient<$Result.GetResult<Prisma.$users_transactionsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Users_transactions.
     * @param {users_transactionsUpdateArgs} args - Arguments to update one Users_transactions.
     * @example
     * // Update one Users_transactions
     * const users_transactions = await prisma.users_transactions.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends users_transactionsUpdateArgs>(args: SelectSubset<T, users_transactionsUpdateArgs<ExtArgs>>): Prisma__users_transactionsClient<$Result.GetResult<Prisma.$users_transactionsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users_transactions.
     * @param {users_transactionsDeleteManyArgs} args - Arguments to filter Users_transactions to delete.
     * @example
     * // Delete a few Users_transactions
     * const { count } = await prisma.users_transactions.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends users_transactionsDeleteManyArgs>(args?: SelectSubset<T, users_transactionsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users_transactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {users_transactionsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users_transactions
     * const users_transactions = await prisma.users_transactions.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends users_transactionsUpdateManyArgs>(args: SelectSubset<T, users_transactionsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users_transactions and returns the data updated in the database.
     * @param {users_transactionsUpdateManyAndReturnArgs} args - Arguments to update many Users_transactions.
     * @example
     * // Update many Users_transactions
     * const users_transactions = await prisma.users_transactions.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users_transactions and only return the `id`
     * const users_transactionsWithIdOnly = await prisma.users_transactions.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends users_transactionsUpdateManyAndReturnArgs>(args: SelectSubset<T, users_transactionsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$users_transactionsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Users_transactions.
     * @param {users_transactionsUpsertArgs} args - Arguments to update or create a Users_transactions.
     * @example
     * // Update or create a Users_transactions
     * const users_transactions = await prisma.users_transactions.upsert({
     *   create: {
     *     // ... data to create a Users_transactions
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Users_transactions we want to update
     *   }
     * })
     */
    upsert<T extends users_transactionsUpsertArgs>(args: SelectSubset<T, users_transactionsUpsertArgs<ExtArgs>>): Prisma__users_transactionsClient<$Result.GetResult<Prisma.$users_transactionsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users_transactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {users_transactionsCountArgs} args - Arguments to filter Users_transactions to count.
     * @example
     * // Count the number of Users_transactions
     * const count = await prisma.users_transactions.count({
     *   where: {
     *     // ... the filter for the Users_transactions we want to count
     *   }
     * })
    **/
    count<T extends users_transactionsCountArgs>(
      args?: Subset<T, users_transactionsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Users_transactionsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Users_transactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Users_transactionsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Users_transactionsAggregateArgs>(args: Subset<T, Users_transactionsAggregateArgs>): Prisma.PrismaPromise<GetUsers_transactionsAggregateType<T>>

    /**
     * Group by Users_transactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {users_transactionsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends users_transactionsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: users_transactionsGroupByArgs['orderBy'] }
        : { orderBy?: users_transactionsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, users_transactionsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsers_transactionsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the users_transactions model
   */
  readonly fields: users_transactionsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for users_transactions.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__users_transactionsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the users_transactions model
   */
  interface users_transactionsFieldRefs {
    readonly id: FieldRef<"users_transactions", 'Int'>
    readonly user_id: FieldRef<"users_transactions", 'String'>
    readonly coin_id: FieldRef<"users_transactions", 'String'>
    readonly amount: FieldRef<"users_transactions", 'Decimal'>
    readonly opening: FieldRef<"users_transactions", 'Decimal'>
    readonly closing: FieldRef<"users_transactions", 'Decimal'>
    readonly order_id: FieldRef<"users_transactions", 'String'>
    readonly type: FieldRef<"users_transactions", 'transaction_type'>
    readonly remarks: FieldRef<"users_transactions", 'remarks_enum'>
    readonly description: FieldRef<"users_transactions", 'String'>
    readonly date_time: FieldRef<"users_transactions", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * users_transactions findUnique
   */
  export type users_transactionsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users_transactions
     */
    select?: users_transactionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users_transactions
     */
    omit?: users_transactionsOmit<ExtArgs> | null
    /**
     * Filter, which users_transactions to fetch.
     */
    where: users_transactionsWhereUniqueInput
  }

  /**
   * users_transactions findUniqueOrThrow
   */
  export type users_transactionsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users_transactions
     */
    select?: users_transactionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users_transactions
     */
    omit?: users_transactionsOmit<ExtArgs> | null
    /**
     * Filter, which users_transactions to fetch.
     */
    where: users_transactionsWhereUniqueInput
  }

  /**
   * users_transactions findFirst
   */
  export type users_transactionsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users_transactions
     */
    select?: users_transactionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users_transactions
     */
    omit?: users_transactionsOmit<ExtArgs> | null
    /**
     * Filter, which users_transactions to fetch.
     */
    where?: users_transactionsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users_transactions to fetch.
     */
    orderBy?: users_transactionsOrderByWithRelationInput | users_transactionsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for users_transactions.
     */
    cursor?: users_transactionsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users_transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users_transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of users_transactions.
     */
    distinct?: Users_transactionsScalarFieldEnum | Users_transactionsScalarFieldEnum[]
  }

  /**
   * users_transactions findFirstOrThrow
   */
  export type users_transactionsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users_transactions
     */
    select?: users_transactionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users_transactions
     */
    omit?: users_transactionsOmit<ExtArgs> | null
    /**
     * Filter, which users_transactions to fetch.
     */
    where?: users_transactionsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users_transactions to fetch.
     */
    orderBy?: users_transactionsOrderByWithRelationInput | users_transactionsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for users_transactions.
     */
    cursor?: users_transactionsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users_transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users_transactions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of users_transactions.
     */
    distinct?: Users_transactionsScalarFieldEnum | Users_transactionsScalarFieldEnum[]
  }

  /**
   * users_transactions findMany
   */
  export type users_transactionsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users_transactions
     */
    select?: users_transactionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users_transactions
     */
    omit?: users_transactionsOmit<ExtArgs> | null
    /**
     * Filter, which users_transactions to fetch.
     */
    where?: users_transactionsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users_transactions to fetch.
     */
    orderBy?: users_transactionsOrderByWithRelationInput | users_transactionsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing users_transactions.
     */
    cursor?: users_transactionsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users_transactions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users_transactions.
     */
    skip?: number
    distinct?: Users_transactionsScalarFieldEnum | Users_transactionsScalarFieldEnum[]
  }

  /**
   * users_transactions create
   */
  export type users_transactionsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users_transactions
     */
    select?: users_transactionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users_transactions
     */
    omit?: users_transactionsOmit<ExtArgs> | null
    /**
     * The data needed to create a users_transactions.
     */
    data: XOR<users_transactionsCreateInput, users_transactionsUncheckedCreateInput>
  }

  /**
   * users_transactions createMany
   */
  export type users_transactionsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many users_transactions.
     */
    data: users_transactionsCreateManyInput | users_transactionsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * users_transactions createManyAndReturn
   */
  export type users_transactionsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users_transactions
     */
    select?: users_transactionsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the users_transactions
     */
    omit?: users_transactionsOmit<ExtArgs> | null
    /**
     * The data used to create many users_transactions.
     */
    data: users_transactionsCreateManyInput | users_transactionsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * users_transactions update
   */
  export type users_transactionsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users_transactions
     */
    select?: users_transactionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users_transactions
     */
    omit?: users_transactionsOmit<ExtArgs> | null
    /**
     * The data needed to update a users_transactions.
     */
    data: XOR<users_transactionsUpdateInput, users_transactionsUncheckedUpdateInput>
    /**
     * Choose, which users_transactions to update.
     */
    where: users_transactionsWhereUniqueInput
  }

  /**
   * users_transactions updateMany
   */
  export type users_transactionsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update users_transactions.
     */
    data: XOR<users_transactionsUpdateManyMutationInput, users_transactionsUncheckedUpdateManyInput>
    /**
     * Filter which users_transactions to update
     */
    where?: users_transactionsWhereInput
    /**
     * Limit how many users_transactions to update.
     */
    limit?: number
  }

  /**
   * users_transactions updateManyAndReturn
   */
  export type users_transactionsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users_transactions
     */
    select?: users_transactionsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the users_transactions
     */
    omit?: users_transactionsOmit<ExtArgs> | null
    /**
     * The data used to update users_transactions.
     */
    data: XOR<users_transactionsUpdateManyMutationInput, users_transactionsUncheckedUpdateManyInput>
    /**
     * Filter which users_transactions to update
     */
    where?: users_transactionsWhereInput
    /**
     * Limit how many users_transactions to update.
     */
    limit?: number
  }

  /**
   * users_transactions upsert
   */
  export type users_transactionsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users_transactions
     */
    select?: users_transactionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users_transactions
     */
    omit?: users_transactionsOmit<ExtArgs> | null
    /**
     * The filter to search for the users_transactions to update in case it exists.
     */
    where: users_transactionsWhereUniqueInput
    /**
     * In case the users_transactions found by the `where` argument doesn't exist, create a new users_transactions with this data.
     */
    create: XOR<users_transactionsCreateInput, users_transactionsUncheckedCreateInput>
    /**
     * In case the users_transactions was found with the provided `where` argument, update it with this data.
     */
    update: XOR<users_transactionsUpdateInput, users_transactionsUncheckedUpdateInput>
  }

  /**
   * users_transactions delete
   */
  export type users_transactionsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users_transactions
     */
    select?: users_transactionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users_transactions
     */
    omit?: users_transactionsOmit<ExtArgs> | null
    /**
     * Filter which users_transactions to delete.
     */
    where: users_transactionsWhereUniqueInput
  }

  /**
   * users_transactions deleteMany
   */
  export type users_transactionsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which users_transactions to delete
     */
    where?: users_transactionsWhereInput
    /**
     * Limit how many users_transactions to delete.
     */
    limit?: number
  }

  /**
   * users_transactions without action
   */
  export type users_transactionsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users_transactions
     */
    select?: users_transactionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users_transactions
     */
    omit?: users_transactionsOmit<ExtArgs> | null
  }


  /**
   * Model withdrawl_history
   */

  export type AggregateWithdrawl_history = {
    _count: Withdrawl_historyCountAggregateOutputType | null
    _avg: Withdrawl_historyAvgAggregateOutputType | null
    _sum: Withdrawl_historySumAggregateOutputType | null
    _min: Withdrawl_historyMinAggregateOutputType | null
    _max: Withdrawl_historyMaxAggregateOutputType | null
  }

  export type Withdrawl_historyAvgAggregateOutputType = {
    id: number | null
    chain_id: number | null
    amount: Decimal | null
    fiat_amount: Decimal | null
    fees: Decimal | null
    final_amount: Decimal | null
  }

  export type Withdrawl_historySumAggregateOutputType = {
    id: number | null
    chain_id: number | null
    amount: Decimal | null
    fiat_amount: Decimal | null
    fees: Decimal | null
    final_amount: Decimal | null
  }

  export type Withdrawl_historyMinAggregateOutputType = {
    id: number | null
    date: Date | null
    user_id: string | null
    coin_id: string | null
    chain_id: number | null
    memo: string | null
    address: string | null
    destination_tag: string | null
    amount: Decimal | null
    fiat_amount: Decimal | null
    fees: Decimal | null
    final_amount: Decimal | null
    transaction_id: string | null
    status: $Enums.deposit_status | null
    created_at: Date | null
  }

  export type Withdrawl_historyMaxAggregateOutputType = {
    id: number | null
    date: Date | null
    user_id: string | null
    coin_id: string | null
    chain_id: number | null
    memo: string | null
    address: string | null
    destination_tag: string | null
    amount: Decimal | null
    fiat_amount: Decimal | null
    fees: Decimal | null
    final_amount: Decimal | null
    transaction_id: string | null
    status: $Enums.deposit_status | null
    created_at: Date | null
  }

  export type Withdrawl_historyCountAggregateOutputType = {
    id: number
    date: number
    user_id: number
    coin_id: number
    chain_id: number
    memo: number
    address: number
    destination_tag: number
    amount: number
    fiat_amount: number
    fees: number
    final_amount: number
    transaction_id: number
    status: number
    created_at: number
    _all: number
  }


  export type Withdrawl_historyAvgAggregateInputType = {
    id?: true
    chain_id?: true
    amount?: true
    fiat_amount?: true
    fees?: true
    final_amount?: true
  }

  export type Withdrawl_historySumAggregateInputType = {
    id?: true
    chain_id?: true
    amount?: true
    fiat_amount?: true
    fees?: true
    final_amount?: true
  }

  export type Withdrawl_historyMinAggregateInputType = {
    id?: true
    date?: true
    user_id?: true
    coin_id?: true
    chain_id?: true
    memo?: true
    address?: true
    destination_tag?: true
    amount?: true
    fiat_amount?: true
    fees?: true
    final_amount?: true
    transaction_id?: true
    status?: true
    created_at?: true
  }

  export type Withdrawl_historyMaxAggregateInputType = {
    id?: true
    date?: true
    user_id?: true
    coin_id?: true
    chain_id?: true
    memo?: true
    address?: true
    destination_tag?: true
    amount?: true
    fiat_amount?: true
    fees?: true
    final_amount?: true
    transaction_id?: true
    status?: true
    created_at?: true
  }

  export type Withdrawl_historyCountAggregateInputType = {
    id?: true
    date?: true
    user_id?: true
    coin_id?: true
    chain_id?: true
    memo?: true
    address?: true
    destination_tag?: true
    amount?: true
    fiat_amount?: true
    fees?: true
    final_amount?: true
    transaction_id?: true
    status?: true
    created_at?: true
    _all?: true
  }

  export type Withdrawl_historyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which withdrawl_history to aggregate.
     */
    where?: withdrawl_historyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of withdrawl_histories to fetch.
     */
    orderBy?: withdrawl_historyOrderByWithRelationInput | withdrawl_historyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: withdrawl_historyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` withdrawl_histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` withdrawl_histories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned withdrawl_histories
    **/
    _count?: true | Withdrawl_historyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Withdrawl_historyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Withdrawl_historySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Withdrawl_historyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Withdrawl_historyMaxAggregateInputType
  }

  export type GetWithdrawl_historyAggregateType<T extends Withdrawl_historyAggregateArgs> = {
        [P in keyof T & keyof AggregateWithdrawl_history]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWithdrawl_history[P]>
      : GetScalarType<T[P], AggregateWithdrawl_history[P]>
  }




  export type withdrawl_historyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: withdrawl_historyWhereInput
    orderBy?: withdrawl_historyOrderByWithAggregationInput | withdrawl_historyOrderByWithAggregationInput[]
    by: Withdrawl_historyScalarFieldEnum[] | Withdrawl_historyScalarFieldEnum
    having?: withdrawl_historyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Withdrawl_historyCountAggregateInputType | true
    _avg?: Withdrawl_historyAvgAggregateInputType
    _sum?: Withdrawl_historySumAggregateInputType
    _min?: Withdrawl_historyMinAggregateInputType
    _max?: Withdrawl_historyMaxAggregateInputType
  }

  export type Withdrawl_historyGroupByOutputType = {
    id: number
    date: Date
    user_id: string
    coin_id: string
    chain_id: number
    memo: string
    address: string
    destination_tag: string
    amount: Decimal
    fiat_amount: Decimal
    fees: Decimal
    final_amount: Decimal
    transaction_id: string | null
    status: $Enums.deposit_status | null
    created_at: Date
    _count: Withdrawl_historyCountAggregateOutputType | null
    _avg: Withdrawl_historyAvgAggregateOutputType | null
    _sum: Withdrawl_historySumAggregateOutputType | null
    _min: Withdrawl_historyMinAggregateOutputType | null
    _max: Withdrawl_historyMaxAggregateOutputType | null
  }

  type GetWithdrawl_historyGroupByPayload<T extends withdrawl_historyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Withdrawl_historyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Withdrawl_historyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Withdrawl_historyGroupByOutputType[P]>
            : GetScalarType<T[P], Withdrawl_historyGroupByOutputType[P]>
        }
      >
    >


  export type withdrawl_historySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    user_id?: boolean
    coin_id?: boolean
    chain_id?: boolean
    memo?: boolean
    address?: boolean
    destination_tag?: boolean
    amount?: boolean
    fiat_amount?: boolean
    fees?: boolean
    final_amount?: boolean
    transaction_id?: boolean
    status?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["withdrawl_history"]>

  export type withdrawl_historySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    user_id?: boolean
    coin_id?: boolean
    chain_id?: boolean
    memo?: boolean
    address?: boolean
    destination_tag?: boolean
    amount?: boolean
    fiat_amount?: boolean
    fees?: boolean
    final_amount?: boolean
    transaction_id?: boolean
    status?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["withdrawl_history"]>

  export type withdrawl_historySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    user_id?: boolean
    coin_id?: boolean
    chain_id?: boolean
    memo?: boolean
    address?: boolean
    destination_tag?: boolean
    amount?: boolean
    fiat_amount?: boolean
    fees?: boolean
    final_amount?: boolean
    transaction_id?: boolean
    status?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["withdrawl_history"]>

  export type withdrawl_historySelectScalar = {
    id?: boolean
    date?: boolean
    user_id?: boolean
    coin_id?: boolean
    chain_id?: boolean
    memo?: boolean
    address?: boolean
    destination_tag?: boolean
    amount?: boolean
    fiat_amount?: boolean
    fees?: boolean
    final_amount?: boolean
    transaction_id?: boolean
    status?: boolean
    created_at?: boolean
  }

  export type withdrawl_historyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "date" | "user_id" | "coin_id" | "chain_id" | "memo" | "address" | "destination_tag" | "amount" | "fiat_amount" | "fees" | "final_amount" | "transaction_id" | "status" | "created_at", ExtArgs["result"]["withdrawl_history"]>

  export type $withdrawl_historyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "withdrawl_history"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      date: Date
      user_id: string
      coin_id: string
      chain_id: number
      memo: string
      address: string
      destination_tag: string
      amount: Prisma.Decimal
      fiat_amount: Prisma.Decimal
      fees: Prisma.Decimal
      final_amount: Prisma.Decimal
      transaction_id: string | null
      status: $Enums.deposit_status | null
      created_at: Date
    }, ExtArgs["result"]["withdrawl_history"]>
    composites: {}
  }

  type withdrawl_historyGetPayload<S extends boolean | null | undefined | withdrawl_historyDefaultArgs> = $Result.GetResult<Prisma.$withdrawl_historyPayload, S>

  type withdrawl_historyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<withdrawl_historyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Withdrawl_historyCountAggregateInputType | true
    }

  export interface withdrawl_historyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['withdrawl_history'], meta: { name: 'withdrawl_history' } }
    /**
     * Find zero or one Withdrawl_history that matches the filter.
     * @param {withdrawl_historyFindUniqueArgs} args - Arguments to find a Withdrawl_history
     * @example
     * // Get one Withdrawl_history
     * const withdrawl_history = await prisma.withdrawl_history.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends withdrawl_historyFindUniqueArgs>(args: SelectSubset<T, withdrawl_historyFindUniqueArgs<ExtArgs>>): Prisma__withdrawl_historyClient<$Result.GetResult<Prisma.$withdrawl_historyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Withdrawl_history that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {withdrawl_historyFindUniqueOrThrowArgs} args - Arguments to find a Withdrawl_history
     * @example
     * // Get one Withdrawl_history
     * const withdrawl_history = await prisma.withdrawl_history.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends withdrawl_historyFindUniqueOrThrowArgs>(args: SelectSubset<T, withdrawl_historyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__withdrawl_historyClient<$Result.GetResult<Prisma.$withdrawl_historyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Withdrawl_history that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {withdrawl_historyFindFirstArgs} args - Arguments to find a Withdrawl_history
     * @example
     * // Get one Withdrawl_history
     * const withdrawl_history = await prisma.withdrawl_history.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends withdrawl_historyFindFirstArgs>(args?: SelectSubset<T, withdrawl_historyFindFirstArgs<ExtArgs>>): Prisma__withdrawl_historyClient<$Result.GetResult<Prisma.$withdrawl_historyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Withdrawl_history that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {withdrawl_historyFindFirstOrThrowArgs} args - Arguments to find a Withdrawl_history
     * @example
     * // Get one Withdrawl_history
     * const withdrawl_history = await prisma.withdrawl_history.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends withdrawl_historyFindFirstOrThrowArgs>(args?: SelectSubset<T, withdrawl_historyFindFirstOrThrowArgs<ExtArgs>>): Prisma__withdrawl_historyClient<$Result.GetResult<Prisma.$withdrawl_historyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Withdrawl_histories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {withdrawl_historyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Withdrawl_histories
     * const withdrawl_histories = await prisma.withdrawl_history.findMany()
     * 
     * // Get first 10 Withdrawl_histories
     * const withdrawl_histories = await prisma.withdrawl_history.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const withdrawl_historyWithIdOnly = await prisma.withdrawl_history.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends withdrawl_historyFindManyArgs>(args?: SelectSubset<T, withdrawl_historyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$withdrawl_historyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Withdrawl_history.
     * @param {withdrawl_historyCreateArgs} args - Arguments to create a Withdrawl_history.
     * @example
     * // Create one Withdrawl_history
     * const Withdrawl_history = await prisma.withdrawl_history.create({
     *   data: {
     *     // ... data to create a Withdrawl_history
     *   }
     * })
     * 
     */
    create<T extends withdrawl_historyCreateArgs>(args: SelectSubset<T, withdrawl_historyCreateArgs<ExtArgs>>): Prisma__withdrawl_historyClient<$Result.GetResult<Prisma.$withdrawl_historyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Withdrawl_histories.
     * @param {withdrawl_historyCreateManyArgs} args - Arguments to create many Withdrawl_histories.
     * @example
     * // Create many Withdrawl_histories
     * const withdrawl_history = await prisma.withdrawl_history.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends withdrawl_historyCreateManyArgs>(args?: SelectSubset<T, withdrawl_historyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Withdrawl_histories and returns the data saved in the database.
     * @param {withdrawl_historyCreateManyAndReturnArgs} args - Arguments to create many Withdrawl_histories.
     * @example
     * // Create many Withdrawl_histories
     * const withdrawl_history = await prisma.withdrawl_history.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Withdrawl_histories and only return the `id`
     * const withdrawl_historyWithIdOnly = await prisma.withdrawl_history.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends withdrawl_historyCreateManyAndReturnArgs>(args?: SelectSubset<T, withdrawl_historyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$withdrawl_historyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Withdrawl_history.
     * @param {withdrawl_historyDeleteArgs} args - Arguments to delete one Withdrawl_history.
     * @example
     * // Delete one Withdrawl_history
     * const Withdrawl_history = await prisma.withdrawl_history.delete({
     *   where: {
     *     // ... filter to delete one Withdrawl_history
     *   }
     * })
     * 
     */
    delete<T extends withdrawl_historyDeleteArgs>(args: SelectSubset<T, withdrawl_historyDeleteArgs<ExtArgs>>): Prisma__withdrawl_historyClient<$Result.GetResult<Prisma.$withdrawl_historyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Withdrawl_history.
     * @param {withdrawl_historyUpdateArgs} args - Arguments to update one Withdrawl_history.
     * @example
     * // Update one Withdrawl_history
     * const withdrawl_history = await prisma.withdrawl_history.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends withdrawl_historyUpdateArgs>(args: SelectSubset<T, withdrawl_historyUpdateArgs<ExtArgs>>): Prisma__withdrawl_historyClient<$Result.GetResult<Prisma.$withdrawl_historyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Withdrawl_histories.
     * @param {withdrawl_historyDeleteManyArgs} args - Arguments to filter Withdrawl_histories to delete.
     * @example
     * // Delete a few Withdrawl_histories
     * const { count } = await prisma.withdrawl_history.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends withdrawl_historyDeleteManyArgs>(args?: SelectSubset<T, withdrawl_historyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Withdrawl_histories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {withdrawl_historyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Withdrawl_histories
     * const withdrawl_history = await prisma.withdrawl_history.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends withdrawl_historyUpdateManyArgs>(args: SelectSubset<T, withdrawl_historyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Withdrawl_histories and returns the data updated in the database.
     * @param {withdrawl_historyUpdateManyAndReturnArgs} args - Arguments to update many Withdrawl_histories.
     * @example
     * // Update many Withdrawl_histories
     * const withdrawl_history = await prisma.withdrawl_history.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Withdrawl_histories and only return the `id`
     * const withdrawl_historyWithIdOnly = await prisma.withdrawl_history.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends withdrawl_historyUpdateManyAndReturnArgs>(args: SelectSubset<T, withdrawl_historyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$withdrawl_historyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Withdrawl_history.
     * @param {withdrawl_historyUpsertArgs} args - Arguments to update or create a Withdrawl_history.
     * @example
     * // Update or create a Withdrawl_history
     * const withdrawl_history = await prisma.withdrawl_history.upsert({
     *   create: {
     *     // ... data to create a Withdrawl_history
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Withdrawl_history we want to update
     *   }
     * })
     */
    upsert<T extends withdrawl_historyUpsertArgs>(args: SelectSubset<T, withdrawl_historyUpsertArgs<ExtArgs>>): Prisma__withdrawl_historyClient<$Result.GetResult<Prisma.$withdrawl_historyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Withdrawl_histories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {withdrawl_historyCountArgs} args - Arguments to filter Withdrawl_histories to count.
     * @example
     * // Count the number of Withdrawl_histories
     * const count = await prisma.withdrawl_history.count({
     *   where: {
     *     // ... the filter for the Withdrawl_histories we want to count
     *   }
     * })
    **/
    count<T extends withdrawl_historyCountArgs>(
      args?: Subset<T, withdrawl_historyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Withdrawl_historyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Withdrawl_history.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Withdrawl_historyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Withdrawl_historyAggregateArgs>(args: Subset<T, Withdrawl_historyAggregateArgs>): Prisma.PrismaPromise<GetWithdrawl_historyAggregateType<T>>

    /**
     * Group by Withdrawl_history.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {withdrawl_historyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends withdrawl_historyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: withdrawl_historyGroupByArgs['orderBy'] }
        : { orderBy?: withdrawl_historyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, withdrawl_historyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWithdrawl_historyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the withdrawl_history model
   */
  readonly fields: withdrawl_historyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for withdrawl_history.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__withdrawl_historyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the withdrawl_history model
   */
  interface withdrawl_historyFieldRefs {
    readonly id: FieldRef<"withdrawl_history", 'Int'>
    readonly date: FieldRef<"withdrawl_history", 'DateTime'>
    readonly user_id: FieldRef<"withdrawl_history", 'String'>
    readonly coin_id: FieldRef<"withdrawl_history", 'String'>
    readonly chain_id: FieldRef<"withdrawl_history", 'Int'>
    readonly memo: FieldRef<"withdrawl_history", 'String'>
    readonly address: FieldRef<"withdrawl_history", 'String'>
    readonly destination_tag: FieldRef<"withdrawl_history", 'String'>
    readonly amount: FieldRef<"withdrawl_history", 'Decimal'>
    readonly fiat_amount: FieldRef<"withdrawl_history", 'Decimal'>
    readonly fees: FieldRef<"withdrawl_history", 'Decimal'>
    readonly final_amount: FieldRef<"withdrawl_history", 'Decimal'>
    readonly transaction_id: FieldRef<"withdrawl_history", 'String'>
    readonly status: FieldRef<"withdrawl_history", 'deposit_status'>
    readonly created_at: FieldRef<"withdrawl_history", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * withdrawl_history findUnique
   */
  export type withdrawl_historyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the withdrawl_history
     */
    select?: withdrawl_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the withdrawl_history
     */
    omit?: withdrawl_historyOmit<ExtArgs> | null
    /**
     * Filter, which withdrawl_history to fetch.
     */
    where: withdrawl_historyWhereUniqueInput
  }

  /**
   * withdrawl_history findUniqueOrThrow
   */
  export type withdrawl_historyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the withdrawl_history
     */
    select?: withdrawl_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the withdrawl_history
     */
    omit?: withdrawl_historyOmit<ExtArgs> | null
    /**
     * Filter, which withdrawl_history to fetch.
     */
    where: withdrawl_historyWhereUniqueInput
  }

  /**
   * withdrawl_history findFirst
   */
  export type withdrawl_historyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the withdrawl_history
     */
    select?: withdrawl_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the withdrawl_history
     */
    omit?: withdrawl_historyOmit<ExtArgs> | null
    /**
     * Filter, which withdrawl_history to fetch.
     */
    where?: withdrawl_historyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of withdrawl_histories to fetch.
     */
    orderBy?: withdrawl_historyOrderByWithRelationInput | withdrawl_historyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for withdrawl_histories.
     */
    cursor?: withdrawl_historyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` withdrawl_histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` withdrawl_histories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of withdrawl_histories.
     */
    distinct?: Withdrawl_historyScalarFieldEnum | Withdrawl_historyScalarFieldEnum[]
  }

  /**
   * withdrawl_history findFirstOrThrow
   */
  export type withdrawl_historyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the withdrawl_history
     */
    select?: withdrawl_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the withdrawl_history
     */
    omit?: withdrawl_historyOmit<ExtArgs> | null
    /**
     * Filter, which withdrawl_history to fetch.
     */
    where?: withdrawl_historyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of withdrawl_histories to fetch.
     */
    orderBy?: withdrawl_historyOrderByWithRelationInput | withdrawl_historyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for withdrawl_histories.
     */
    cursor?: withdrawl_historyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` withdrawl_histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` withdrawl_histories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of withdrawl_histories.
     */
    distinct?: Withdrawl_historyScalarFieldEnum | Withdrawl_historyScalarFieldEnum[]
  }

  /**
   * withdrawl_history findMany
   */
  export type withdrawl_historyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the withdrawl_history
     */
    select?: withdrawl_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the withdrawl_history
     */
    omit?: withdrawl_historyOmit<ExtArgs> | null
    /**
     * Filter, which withdrawl_histories to fetch.
     */
    where?: withdrawl_historyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of withdrawl_histories to fetch.
     */
    orderBy?: withdrawl_historyOrderByWithRelationInput | withdrawl_historyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing withdrawl_histories.
     */
    cursor?: withdrawl_historyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` withdrawl_histories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` withdrawl_histories.
     */
    skip?: number
    distinct?: Withdrawl_historyScalarFieldEnum | Withdrawl_historyScalarFieldEnum[]
  }

  /**
   * withdrawl_history create
   */
  export type withdrawl_historyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the withdrawl_history
     */
    select?: withdrawl_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the withdrawl_history
     */
    omit?: withdrawl_historyOmit<ExtArgs> | null
    /**
     * The data needed to create a withdrawl_history.
     */
    data: XOR<withdrawl_historyCreateInput, withdrawl_historyUncheckedCreateInput>
  }

  /**
   * withdrawl_history createMany
   */
  export type withdrawl_historyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many withdrawl_histories.
     */
    data: withdrawl_historyCreateManyInput | withdrawl_historyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * withdrawl_history createManyAndReturn
   */
  export type withdrawl_historyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the withdrawl_history
     */
    select?: withdrawl_historySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the withdrawl_history
     */
    omit?: withdrawl_historyOmit<ExtArgs> | null
    /**
     * The data used to create many withdrawl_histories.
     */
    data: withdrawl_historyCreateManyInput | withdrawl_historyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * withdrawl_history update
   */
  export type withdrawl_historyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the withdrawl_history
     */
    select?: withdrawl_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the withdrawl_history
     */
    omit?: withdrawl_historyOmit<ExtArgs> | null
    /**
     * The data needed to update a withdrawl_history.
     */
    data: XOR<withdrawl_historyUpdateInput, withdrawl_historyUncheckedUpdateInput>
    /**
     * Choose, which withdrawl_history to update.
     */
    where: withdrawl_historyWhereUniqueInput
  }

  /**
   * withdrawl_history updateMany
   */
  export type withdrawl_historyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update withdrawl_histories.
     */
    data: XOR<withdrawl_historyUpdateManyMutationInput, withdrawl_historyUncheckedUpdateManyInput>
    /**
     * Filter which withdrawl_histories to update
     */
    where?: withdrawl_historyWhereInput
    /**
     * Limit how many withdrawl_histories to update.
     */
    limit?: number
  }

  /**
   * withdrawl_history updateManyAndReturn
   */
  export type withdrawl_historyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the withdrawl_history
     */
    select?: withdrawl_historySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the withdrawl_history
     */
    omit?: withdrawl_historyOmit<ExtArgs> | null
    /**
     * The data used to update withdrawl_histories.
     */
    data: XOR<withdrawl_historyUpdateManyMutationInput, withdrawl_historyUncheckedUpdateManyInput>
    /**
     * Filter which withdrawl_histories to update
     */
    where?: withdrawl_historyWhereInput
    /**
     * Limit how many withdrawl_histories to update.
     */
    limit?: number
  }

  /**
   * withdrawl_history upsert
   */
  export type withdrawl_historyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the withdrawl_history
     */
    select?: withdrawl_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the withdrawl_history
     */
    omit?: withdrawl_historyOmit<ExtArgs> | null
    /**
     * The filter to search for the withdrawl_history to update in case it exists.
     */
    where: withdrawl_historyWhereUniqueInput
    /**
     * In case the withdrawl_history found by the `where` argument doesn't exist, create a new withdrawl_history with this data.
     */
    create: XOR<withdrawl_historyCreateInput, withdrawl_historyUncheckedCreateInput>
    /**
     * In case the withdrawl_history was found with the provided `where` argument, update it with this data.
     */
    update: XOR<withdrawl_historyUpdateInput, withdrawl_historyUncheckedUpdateInput>
  }

  /**
   * withdrawl_history delete
   */
  export type withdrawl_historyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the withdrawl_history
     */
    select?: withdrawl_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the withdrawl_history
     */
    omit?: withdrawl_historyOmit<ExtArgs> | null
    /**
     * Filter which withdrawl_history to delete.
     */
    where: withdrawl_historyWhereUniqueInput
  }

  /**
   * withdrawl_history deleteMany
   */
  export type withdrawl_historyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which withdrawl_histories to delete
     */
    where?: withdrawl_historyWhereInput
    /**
     * Limit how many withdrawl_histories to delete.
     */
    limit?: number
  }

  /**
   * withdrawl_history without action
   */
  export type withdrawl_historyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the withdrawl_history
     */
    select?: withdrawl_historySelect<ExtArgs> | null
    /**
     * Omit specific fields from the withdrawl_history
     */
    omit?: withdrawl_historyOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const Activity_logsScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    ip_address: 'ip_address',
    activity_type: 'activity_type',
    device_type: 'device_type',
    device_info: 'device_info',
    location: 'location',
    timestamp: 'timestamp'
  };

  export type Activity_logsScalarFieldEnum = (typeof Activity_logsScalarFieldEnum)[keyof typeof Activity_logsScalarFieldEnum]


  export const BalancesScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    currency_id: 'currency_id',
    main_balance: 'main_balance',
    locked_balance: 'locked_balance',
    current_balance: 'current_balance',
    updated_at: 'updated_at',
    created_at: 'created_at'
  };

  export type BalancesScalarFieldEnum = (typeof BalancesScalarFieldEnum)[keyof typeof BalancesScalarFieldEnum]


  export const Buy_sell_order_responseScalarFieldEnum: {
    id: 'id',
    order_id: 'order_id',
    api_order_id: 'api_order_id',
    response: 'response'
  };

  export type Buy_sell_order_responseScalarFieldEnum = (typeof Buy_sell_order_responseScalarFieldEnum)[keyof typeof Buy_sell_order_responseScalarFieldEnum]


  export const Buy_sell_pro_in_orderScalarFieldEnum: {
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

  export type Buy_sell_pro_in_orderScalarFieldEnum = (typeof Buy_sell_pro_in_orderScalarFieldEnum)[keyof typeof Buy_sell_pro_in_orderScalarFieldEnum]


  export const Buy_sell_pro_limit_openScalarFieldEnum: {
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

  export type Buy_sell_pro_limit_openScalarFieldEnum = (typeof Buy_sell_pro_limit_openScalarFieldEnum)[keyof typeof Buy_sell_pro_limit_openScalarFieldEnum]


  export const Deposit_historyScalarFieldEnum: {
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

  export type Deposit_historyScalarFieldEnum = (typeof Deposit_historyScalarFieldEnum)[keyof typeof Deposit_historyScalarFieldEnum]


  export const Trade_feeScalarFieldEnum: {
    id: 'id',
    order_id: 'order_id',
    user_id: 'user_id',
    pair_id: 'pair_id',
    currency_id: 'currency_id',
    amount: 'amount',
    fee: 'fee',
    created_at: 'created_at'
  };

  export type Trade_feeScalarFieldEnum = (typeof Trade_feeScalarFieldEnum)[keyof typeof Trade_feeScalarFieldEnum]


  export const User_walletScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    chain_id: 'chain_id',
    evm_compatible: 'evm_compatible',
    memo: 'memo',
    address: 'address'
  };

  export type User_walletScalarFieldEnum = (typeof User_walletScalarFieldEnum)[keyof typeof User_walletScalarFieldEnum]


  export const Users_transactionsScalarFieldEnum: {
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

  export type Users_transactionsScalarFieldEnum = (typeof Users_transactionsScalarFieldEnum)[keyof typeof Users_transactionsScalarFieldEnum]


  export const Withdrawl_historyScalarFieldEnum: {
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

  export type Withdrawl_historyScalarFieldEnum = (typeof Withdrawl_historyScalarFieldEnum)[keyof typeof Withdrawl_historyScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'order_side'
   */
  export type Enumorder_sideFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'order_side'>
    


  /**
   * Reference to a field of type 'order_side[]'
   */
  export type ListEnumorder_sideFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'order_side[]'>
    


  /**
   * Reference to a field of type 'order_type_enum'
   */
  export type Enumorder_type_enumFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'order_type_enum'>
    


  /**
   * Reference to a field of type 'order_type_enum[]'
   */
  export type ListEnumorder_type_enumFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'order_type_enum[]'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


  /**
   * Reference to a field of type 'deposit_status'
   */
  export type Enumdeposit_statusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'deposit_status'>
    


  /**
   * Reference to a field of type 'deposit_status[]'
   */
  export type ListEnumdeposit_statusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'deposit_status[]'>
    


  /**
   * Reference to a field of type 'evm_enum'
   */
  export type Enumevm_enumFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'evm_enum'>
    


  /**
   * Reference to a field of type 'evm_enum[]'
   */
  export type ListEnumevm_enumFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'evm_enum[]'>
    


  /**
   * Reference to a field of type 'transaction_type'
   */
  export type Enumtransaction_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'transaction_type'>
    


  /**
   * Reference to a field of type 'transaction_type[]'
   */
  export type ListEnumtransaction_typeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'transaction_type[]'>
    


  /**
   * Reference to a field of type 'remarks_enum'
   */
  export type Enumremarks_enumFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'remarks_enum'>
    


  /**
   * Reference to a field of type 'remarks_enum[]'
   */
  export type ListEnumremarks_enumFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'remarks_enum[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type activity_logsWhereInput = {
    AND?: activity_logsWhereInput | activity_logsWhereInput[]
    OR?: activity_logsWhereInput[]
    NOT?: activity_logsWhereInput | activity_logsWhereInput[]
    id?: IntFilter<"activity_logs"> | number
    user_id?: StringFilter<"activity_logs"> | string
    ip_address?: StringFilter<"activity_logs"> | string
    activity_type?: StringFilter<"activity_logs"> | string
    device_type?: StringFilter<"activity_logs"> | string
    device_info?: StringFilter<"activity_logs"> | string
    location?: StringNullableFilter<"activity_logs"> | string | null
    timestamp?: DateTimeFilter<"activity_logs"> | Date | string
  }

  export type activity_logsOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    ip_address?: SortOrder
    activity_type?: SortOrder
    device_type?: SortOrder
    device_info?: SortOrder
    location?: SortOrderInput | SortOrder
    timestamp?: SortOrder
  }

  export type activity_logsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: activity_logsWhereInput | activity_logsWhereInput[]
    OR?: activity_logsWhereInput[]
    NOT?: activity_logsWhereInput | activity_logsWhereInput[]
    user_id?: StringFilter<"activity_logs"> | string
    ip_address?: StringFilter<"activity_logs"> | string
    activity_type?: StringFilter<"activity_logs"> | string
    device_type?: StringFilter<"activity_logs"> | string
    device_info?: StringFilter<"activity_logs"> | string
    location?: StringNullableFilter<"activity_logs"> | string | null
    timestamp?: DateTimeFilter<"activity_logs"> | Date | string
  }, "id">

  export type activity_logsOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    ip_address?: SortOrder
    activity_type?: SortOrder
    device_type?: SortOrder
    device_info?: SortOrder
    location?: SortOrderInput | SortOrder
    timestamp?: SortOrder
    _count?: activity_logsCountOrderByAggregateInput
    _avg?: activity_logsAvgOrderByAggregateInput
    _max?: activity_logsMaxOrderByAggregateInput
    _min?: activity_logsMinOrderByAggregateInput
    _sum?: activity_logsSumOrderByAggregateInput
  }

  export type activity_logsScalarWhereWithAggregatesInput = {
    AND?: activity_logsScalarWhereWithAggregatesInput | activity_logsScalarWhereWithAggregatesInput[]
    OR?: activity_logsScalarWhereWithAggregatesInput[]
    NOT?: activity_logsScalarWhereWithAggregatesInput | activity_logsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"activity_logs"> | number
    user_id?: StringWithAggregatesFilter<"activity_logs"> | string
    ip_address?: StringWithAggregatesFilter<"activity_logs"> | string
    activity_type?: StringWithAggregatesFilter<"activity_logs"> | string
    device_type?: StringWithAggregatesFilter<"activity_logs"> | string
    device_info?: StringWithAggregatesFilter<"activity_logs"> | string
    location?: StringNullableWithAggregatesFilter<"activity_logs"> | string | null
    timestamp?: DateTimeWithAggregatesFilter<"activity_logs"> | Date | string
  }

  export type balancesWhereInput = {
    AND?: balancesWhereInput | balancesWhereInput[]
    OR?: balancesWhereInput[]
    NOT?: balancesWhereInput | balancesWhereInput[]
    id?: IntFilter<"balances"> | number
    user_id?: StringFilter<"balances"> | string
    currency_id?: StringFilter<"balances"> | string
    main_balance?: DecimalFilter<"balances"> | Decimal | DecimalJsLike | number | string
    locked_balance?: DecimalFilter<"balances"> | Decimal | DecimalJsLike | number | string
    current_balance?: DecimalFilter<"balances"> | Decimal | DecimalJsLike | number | string
    updated_at?: DateTimeNullableFilter<"balances"> | Date | string | null
    created_at?: DateTimeFilter<"balances"> | Date | string
  }

  export type balancesOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    currency_id?: SortOrder
    main_balance?: SortOrder
    locked_balance?: SortOrder
    current_balance?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
  }

  export type balancesWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    user_id_currency_id?: balancesUser_idCurrency_idCompoundUniqueInput
    AND?: balancesWhereInput | balancesWhereInput[]
    OR?: balancesWhereInput[]
    NOT?: balancesWhereInput | balancesWhereInput[]
    user_id?: StringFilter<"balances"> | string
    currency_id?: StringFilter<"balances"> | string
    main_balance?: DecimalFilter<"balances"> | Decimal | DecimalJsLike | number | string
    locked_balance?: DecimalFilter<"balances"> | Decimal | DecimalJsLike | number | string
    current_balance?: DecimalFilter<"balances"> | Decimal | DecimalJsLike | number | string
    updated_at?: DateTimeNullableFilter<"balances"> | Date | string | null
    created_at?: DateTimeFilter<"balances"> | Date | string
  }, "id" | "user_id_currency_id">

  export type balancesOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    currency_id?: SortOrder
    main_balance?: SortOrder
    locked_balance?: SortOrder
    current_balance?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    created_at?: SortOrder
    _count?: balancesCountOrderByAggregateInput
    _avg?: balancesAvgOrderByAggregateInput
    _max?: balancesMaxOrderByAggregateInput
    _min?: balancesMinOrderByAggregateInput
    _sum?: balancesSumOrderByAggregateInput
  }

  export type balancesScalarWhereWithAggregatesInput = {
    AND?: balancesScalarWhereWithAggregatesInput | balancesScalarWhereWithAggregatesInput[]
    OR?: balancesScalarWhereWithAggregatesInput[]
    NOT?: balancesScalarWhereWithAggregatesInput | balancesScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"balances"> | number
    user_id?: StringWithAggregatesFilter<"balances"> | string
    currency_id?: StringWithAggregatesFilter<"balances"> | string
    main_balance?: DecimalWithAggregatesFilter<"balances"> | Decimal | DecimalJsLike | number | string
    locked_balance?: DecimalWithAggregatesFilter<"balances"> | Decimal | DecimalJsLike | number | string
    current_balance?: DecimalWithAggregatesFilter<"balances"> | Decimal | DecimalJsLike | number | string
    updated_at?: DateTimeNullableWithAggregatesFilter<"balances"> | Date | string | null
    created_at?: DateTimeWithAggregatesFilter<"balances"> | Date | string
  }

  export type buy_sell_order_responseWhereInput = {
    AND?: buy_sell_order_responseWhereInput | buy_sell_order_responseWhereInput[]
    OR?: buy_sell_order_responseWhereInput[]
    NOT?: buy_sell_order_responseWhereInput | buy_sell_order_responseWhereInput[]
    id?: IntFilter<"buy_sell_order_response"> | number
    order_id?: StringFilter<"buy_sell_order_response"> | string
    api_order_id?: StringFilter<"buy_sell_order_response"> | string
    response?: StringNullableFilter<"buy_sell_order_response"> | string | null
  }

  export type buy_sell_order_responseOrderByWithRelationInput = {
    id?: SortOrder
    order_id?: SortOrder
    api_order_id?: SortOrder
    response?: SortOrderInput | SortOrder
  }

  export type buy_sell_order_responseWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: buy_sell_order_responseWhereInput | buy_sell_order_responseWhereInput[]
    OR?: buy_sell_order_responseWhereInput[]
    NOT?: buy_sell_order_responseWhereInput | buy_sell_order_responseWhereInput[]
    order_id?: StringFilter<"buy_sell_order_response"> | string
    api_order_id?: StringFilter<"buy_sell_order_response"> | string
    response?: StringNullableFilter<"buy_sell_order_response"> | string | null
  }, "id">

  export type buy_sell_order_responseOrderByWithAggregationInput = {
    id?: SortOrder
    order_id?: SortOrder
    api_order_id?: SortOrder
    response?: SortOrderInput | SortOrder
    _count?: buy_sell_order_responseCountOrderByAggregateInput
    _avg?: buy_sell_order_responseAvgOrderByAggregateInput
    _max?: buy_sell_order_responseMaxOrderByAggregateInput
    _min?: buy_sell_order_responseMinOrderByAggregateInput
    _sum?: buy_sell_order_responseSumOrderByAggregateInput
  }

  export type buy_sell_order_responseScalarWhereWithAggregatesInput = {
    AND?: buy_sell_order_responseScalarWhereWithAggregatesInput | buy_sell_order_responseScalarWhereWithAggregatesInput[]
    OR?: buy_sell_order_responseScalarWhereWithAggregatesInput[]
    NOT?: buy_sell_order_responseScalarWhereWithAggregatesInput | buy_sell_order_responseScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"buy_sell_order_response"> | number
    order_id?: StringWithAggregatesFilter<"buy_sell_order_response"> | string
    api_order_id?: StringWithAggregatesFilter<"buy_sell_order_response"> | string
    response?: StringNullableWithAggregatesFilter<"buy_sell_order_response"> | string | null
  }

  export type buy_sell_pro_in_orderWhereInput = {
    AND?: buy_sell_pro_in_orderWhereInput | buy_sell_pro_in_orderWhereInput[]
    OR?: buy_sell_pro_in_orderWhereInput[]
    NOT?: buy_sell_pro_in_orderWhereInput | buy_sell_pro_in_orderWhereInput[]
    id?: IntFilter<"buy_sell_pro_in_order"> | number
    user_id?: StringFilter<"buy_sell_pro_in_order"> | string
    pair_id?: StringFilter<"buy_sell_pro_in_order"> | string
    type?: Enumorder_sideFilter<"buy_sell_pro_in_order"> | $Enums.order_side
    base_quantity?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    quote_quantity?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    executed_base_quantity?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    order_price?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    executed_base_after_fees?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    executed_quote_after_fees?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    order_id?: StringFilter<"buy_sell_pro_in_order"> | string
    api_order_id?: StringFilter<"buy_sell_pro_in_order"> | string
    order_type?: Enumorder_type_enumFilter<"buy_sell_pro_in_order"> | $Enums.order_type_enum
    status?: StringFilter<"buy_sell_pro_in_order"> | string
    trade_id?: BigIntFilter<"buy_sell_pro_in_order"> | bigint | number
    api_id?: BigIntFilter<"buy_sell_pro_in_order"> | bigint | number
    date_time?: BigIntNullableFilter<"buy_sell_pro_in_order"> | bigint | number | null
    buy_sell_fees?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    stop_limit_price?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    api?: StringFilter<"buy_sell_pro_in_order"> | string
    device?: StringFilter<"buy_sell_pro_in_order"> | string
  }

  export type buy_sell_pro_in_orderOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    pair_id?: SortOrder
    type?: SortOrder
    base_quantity?: SortOrder
    quote_quantity?: SortOrder
    executed_base_quantity?: SortOrder
    executed_quote_quantity?: SortOrder
    order_price?: SortOrder
    executed_base_after_fees?: SortOrder
    executed_quote_after_fees?: SortOrder
    order_id?: SortOrder
    api_order_id?: SortOrder
    order_type?: SortOrder
    status?: SortOrder
    trade_id?: SortOrder
    api_id?: SortOrder
    date_time?: SortOrderInput | SortOrder
    buy_sell_fees?: SortOrder
    stop_limit_price?: SortOrder
    api?: SortOrder
    device?: SortOrder
  }

  export type buy_sell_pro_in_orderWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: buy_sell_pro_in_orderWhereInput | buy_sell_pro_in_orderWhereInput[]
    OR?: buy_sell_pro_in_orderWhereInput[]
    NOT?: buy_sell_pro_in_orderWhereInput | buy_sell_pro_in_orderWhereInput[]
    user_id?: StringFilter<"buy_sell_pro_in_order"> | string
    pair_id?: StringFilter<"buy_sell_pro_in_order"> | string
    type?: Enumorder_sideFilter<"buy_sell_pro_in_order"> | $Enums.order_side
    base_quantity?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    quote_quantity?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    executed_base_quantity?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    order_price?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    executed_base_after_fees?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    executed_quote_after_fees?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    order_id?: StringFilter<"buy_sell_pro_in_order"> | string
    api_order_id?: StringFilter<"buy_sell_pro_in_order"> | string
    order_type?: Enumorder_type_enumFilter<"buy_sell_pro_in_order"> | $Enums.order_type_enum
    status?: StringFilter<"buy_sell_pro_in_order"> | string
    trade_id?: BigIntFilter<"buy_sell_pro_in_order"> | bigint | number
    api_id?: BigIntFilter<"buy_sell_pro_in_order"> | bigint | number
    date_time?: BigIntNullableFilter<"buy_sell_pro_in_order"> | bigint | number | null
    buy_sell_fees?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    stop_limit_price?: DecimalFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    api?: StringFilter<"buy_sell_pro_in_order"> | string
    device?: StringFilter<"buy_sell_pro_in_order"> | string
  }, "id">

  export type buy_sell_pro_in_orderOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    pair_id?: SortOrder
    type?: SortOrder
    base_quantity?: SortOrder
    quote_quantity?: SortOrder
    executed_base_quantity?: SortOrder
    executed_quote_quantity?: SortOrder
    order_price?: SortOrder
    executed_base_after_fees?: SortOrder
    executed_quote_after_fees?: SortOrder
    order_id?: SortOrder
    api_order_id?: SortOrder
    order_type?: SortOrder
    status?: SortOrder
    trade_id?: SortOrder
    api_id?: SortOrder
    date_time?: SortOrderInput | SortOrder
    buy_sell_fees?: SortOrder
    stop_limit_price?: SortOrder
    api?: SortOrder
    device?: SortOrder
    _count?: buy_sell_pro_in_orderCountOrderByAggregateInput
    _avg?: buy_sell_pro_in_orderAvgOrderByAggregateInput
    _max?: buy_sell_pro_in_orderMaxOrderByAggregateInput
    _min?: buy_sell_pro_in_orderMinOrderByAggregateInput
    _sum?: buy_sell_pro_in_orderSumOrderByAggregateInput
  }

  export type buy_sell_pro_in_orderScalarWhereWithAggregatesInput = {
    AND?: buy_sell_pro_in_orderScalarWhereWithAggregatesInput | buy_sell_pro_in_orderScalarWhereWithAggregatesInput[]
    OR?: buy_sell_pro_in_orderScalarWhereWithAggregatesInput[]
    NOT?: buy_sell_pro_in_orderScalarWhereWithAggregatesInput | buy_sell_pro_in_orderScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"buy_sell_pro_in_order"> | number
    user_id?: StringWithAggregatesFilter<"buy_sell_pro_in_order"> | string
    pair_id?: StringWithAggregatesFilter<"buy_sell_pro_in_order"> | string
    type?: Enumorder_sideWithAggregatesFilter<"buy_sell_pro_in_order"> | $Enums.order_side
    base_quantity?: DecimalWithAggregatesFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    quote_quantity?: DecimalWithAggregatesFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    executed_base_quantity?: DecimalWithAggregatesFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: DecimalWithAggregatesFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    order_price?: DecimalWithAggregatesFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    executed_base_after_fees?: DecimalWithAggregatesFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    executed_quote_after_fees?: DecimalWithAggregatesFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    order_id?: StringWithAggregatesFilter<"buy_sell_pro_in_order"> | string
    api_order_id?: StringWithAggregatesFilter<"buy_sell_pro_in_order"> | string
    order_type?: Enumorder_type_enumWithAggregatesFilter<"buy_sell_pro_in_order"> | $Enums.order_type_enum
    status?: StringWithAggregatesFilter<"buy_sell_pro_in_order"> | string
    trade_id?: BigIntWithAggregatesFilter<"buy_sell_pro_in_order"> | bigint | number
    api_id?: BigIntWithAggregatesFilter<"buy_sell_pro_in_order"> | bigint | number
    date_time?: BigIntNullableWithAggregatesFilter<"buy_sell_pro_in_order"> | bigint | number | null
    buy_sell_fees?: DecimalWithAggregatesFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    stop_limit_price?: DecimalWithAggregatesFilter<"buy_sell_pro_in_order"> | Decimal | DecimalJsLike | number | string
    api?: StringWithAggregatesFilter<"buy_sell_pro_in_order"> | string
    device?: StringWithAggregatesFilter<"buy_sell_pro_in_order"> | string
  }

  export type buy_sell_pro_limit_openWhereInput = {
    AND?: buy_sell_pro_limit_openWhereInput | buy_sell_pro_limit_openWhereInput[]
    OR?: buy_sell_pro_limit_openWhereInput[]
    NOT?: buy_sell_pro_limit_openWhereInput | buy_sell_pro_limit_openWhereInput[]
    id?: IntFilter<"buy_sell_pro_limit_open"> | number
    user_id?: StringFilter<"buy_sell_pro_limit_open"> | string
    pair_id?: IntFilter<"buy_sell_pro_limit_open"> | number
    type?: Enumorder_sideFilter<"buy_sell_pro_limit_open"> | $Enums.order_side
    base_quantity?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    quote_quantity?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    order_price?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    executed_base_quantity?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    stop_limit_price?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    oco_stop_limit_price?: DecimalNullableFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string | null
    final_amount?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    order_id?: StringFilter<"buy_sell_pro_limit_open"> | string
    api_order_id?: StringFilter<"buy_sell_pro_limit_open"> | string
    order_type?: Enumorder_type_enumFilter<"buy_sell_pro_limit_open"> | $Enums.order_type_enum
    buy_sell_fees?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    fee_currency?: StringNullableFilter<"buy_sell_pro_limit_open"> | string | null
    status?: StringFilter<"buy_sell_pro_limit_open"> | string
    api_id?: StringFilter<"buy_sell_pro_limit_open"> | string
    response?: StringNullableFilter<"buy_sell_pro_limit_open"> | string | null
    trade_id?: BigIntFilter<"buy_sell_pro_limit_open"> | bigint | number
    account_id?: StringFilter<"buy_sell_pro_limit_open"> | string
    date_time?: BigIntNullableFilter<"buy_sell_pro_limit_open"> | bigint | number | null
    cancelled_date_time?: BigIntNullableFilter<"buy_sell_pro_limit_open"> | bigint | number | null
    response_time?: StringFilter<"buy_sell_pro_limit_open"> | string
    profit?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    api?: IntFilter<"buy_sell_pro_limit_open"> | number
    device?: StringNullableFilter<"buy_sell_pro_limit_open"> | string | null
    created_at?: DateTimeFilter<"buy_sell_pro_limit_open"> | Date | string
    updated_at?: DateTimeNullableFilter<"buy_sell_pro_limit_open"> | Date | string | null
  }

  export type buy_sell_pro_limit_openOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    pair_id?: SortOrder
    type?: SortOrder
    base_quantity?: SortOrder
    quote_quantity?: SortOrder
    order_price?: SortOrder
    executed_base_quantity?: SortOrder
    executed_quote_quantity?: SortOrder
    stop_limit_price?: SortOrder
    oco_stop_limit_price?: SortOrderInput | SortOrder
    final_amount?: SortOrder
    order_id?: SortOrder
    api_order_id?: SortOrder
    order_type?: SortOrder
    buy_sell_fees?: SortOrder
    fee_currency?: SortOrderInput | SortOrder
    status?: SortOrder
    api_id?: SortOrder
    response?: SortOrderInput | SortOrder
    trade_id?: SortOrder
    account_id?: SortOrder
    date_time?: SortOrderInput | SortOrder
    cancelled_date_time?: SortOrderInput | SortOrder
    response_time?: SortOrder
    profit?: SortOrder
    api?: SortOrder
    device?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrderInput | SortOrder
  }

  export type buy_sell_pro_limit_openWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    order_id?: string
    AND?: buy_sell_pro_limit_openWhereInput | buy_sell_pro_limit_openWhereInput[]
    OR?: buy_sell_pro_limit_openWhereInput[]
    NOT?: buy_sell_pro_limit_openWhereInput | buy_sell_pro_limit_openWhereInput[]
    user_id?: StringFilter<"buy_sell_pro_limit_open"> | string
    pair_id?: IntFilter<"buy_sell_pro_limit_open"> | number
    type?: Enumorder_sideFilter<"buy_sell_pro_limit_open"> | $Enums.order_side
    base_quantity?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    quote_quantity?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    order_price?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    executed_base_quantity?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    stop_limit_price?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    oco_stop_limit_price?: DecimalNullableFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string | null
    final_amount?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    api_order_id?: StringFilter<"buy_sell_pro_limit_open"> | string
    order_type?: Enumorder_type_enumFilter<"buy_sell_pro_limit_open"> | $Enums.order_type_enum
    buy_sell_fees?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    fee_currency?: StringNullableFilter<"buy_sell_pro_limit_open"> | string | null
    status?: StringFilter<"buy_sell_pro_limit_open"> | string
    api_id?: StringFilter<"buy_sell_pro_limit_open"> | string
    response?: StringNullableFilter<"buy_sell_pro_limit_open"> | string | null
    trade_id?: BigIntFilter<"buy_sell_pro_limit_open"> | bigint | number
    account_id?: StringFilter<"buy_sell_pro_limit_open"> | string
    date_time?: BigIntNullableFilter<"buy_sell_pro_limit_open"> | bigint | number | null
    cancelled_date_time?: BigIntNullableFilter<"buy_sell_pro_limit_open"> | bigint | number | null
    response_time?: StringFilter<"buy_sell_pro_limit_open"> | string
    profit?: DecimalFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    api?: IntFilter<"buy_sell_pro_limit_open"> | number
    device?: StringNullableFilter<"buy_sell_pro_limit_open"> | string | null
    created_at?: DateTimeFilter<"buy_sell_pro_limit_open"> | Date | string
    updated_at?: DateTimeNullableFilter<"buy_sell_pro_limit_open"> | Date | string | null
  }, "id" | "order_id">

  export type buy_sell_pro_limit_openOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    pair_id?: SortOrder
    type?: SortOrder
    base_quantity?: SortOrder
    quote_quantity?: SortOrder
    order_price?: SortOrder
    executed_base_quantity?: SortOrder
    executed_quote_quantity?: SortOrder
    stop_limit_price?: SortOrder
    oco_stop_limit_price?: SortOrderInput | SortOrder
    final_amount?: SortOrder
    order_id?: SortOrder
    api_order_id?: SortOrder
    order_type?: SortOrder
    buy_sell_fees?: SortOrder
    fee_currency?: SortOrderInput | SortOrder
    status?: SortOrder
    api_id?: SortOrder
    response?: SortOrderInput | SortOrder
    trade_id?: SortOrder
    account_id?: SortOrder
    date_time?: SortOrderInput | SortOrder
    cancelled_date_time?: SortOrderInput | SortOrder
    response_time?: SortOrder
    profit?: SortOrder
    api?: SortOrder
    device?: SortOrderInput | SortOrder
    created_at?: SortOrder
    updated_at?: SortOrderInput | SortOrder
    _count?: buy_sell_pro_limit_openCountOrderByAggregateInput
    _avg?: buy_sell_pro_limit_openAvgOrderByAggregateInput
    _max?: buy_sell_pro_limit_openMaxOrderByAggregateInput
    _min?: buy_sell_pro_limit_openMinOrderByAggregateInput
    _sum?: buy_sell_pro_limit_openSumOrderByAggregateInput
  }

  export type buy_sell_pro_limit_openScalarWhereWithAggregatesInput = {
    AND?: buy_sell_pro_limit_openScalarWhereWithAggregatesInput | buy_sell_pro_limit_openScalarWhereWithAggregatesInput[]
    OR?: buy_sell_pro_limit_openScalarWhereWithAggregatesInput[]
    NOT?: buy_sell_pro_limit_openScalarWhereWithAggregatesInput | buy_sell_pro_limit_openScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"buy_sell_pro_limit_open"> | number
    user_id?: StringWithAggregatesFilter<"buy_sell_pro_limit_open"> | string
    pair_id?: IntWithAggregatesFilter<"buy_sell_pro_limit_open"> | number
    type?: Enumorder_sideWithAggregatesFilter<"buy_sell_pro_limit_open"> | $Enums.order_side
    base_quantity?: DecimalWithAggregatesFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    quote_quantity?: DecimalWithAggregatesFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    order_price?: DecimalWithAggregatesFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    executed_base_quantity?: DecimalWithAggregatesFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: DecimalWithAggregatesFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    stop_limit_price?: DecimalWithAggregatesFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    oco_stop_limit_price?: DecimalNullableWithAggregatesFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string | null
    final_amount?: DecimalWithAggregatesFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    order_id?: StringWithAggregatesFilter<"buy_sell_pro_limit_open"> | string
    api_order_id?: StringWithAggregatesFilter<"buy_sell_pro_limit_open"> | string
    order_type?: Enumorder_type_enumWithAggregatesFilter<"buy_sell_pro_limit_open"> | $Enums.order_type_enum
    buy_sell_fees?: DecimalWithAggregatesFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    fee_currency?: StringNullableWithAggregatesFilter<"buy_sell_pro_limit_open"> | string | null
    status?: StringWithAggregatesFilter<"buy_sell_pro_limit_open"> | string
    api_id?: StringWithAggregatesFilter<"buy_sell_pro_limit_open"> | string
    response?: StringNullableWithAggregatesFilter<"buy_sell_pro_limit_open"> | string | null
    trade_id?: BigIntWithAggregatesFilter<"buy_sell_pro_limit_open"> | bigint | number
    account_id?: StringWithAggregatesFilter<"buy_sell_pro_limit_open"> | string
    date_time?: BigIntNullableWithAggregatesFilter<"buy_sell_pro_limit_open"> | bigint | number | null
    cancelled_date_time?: BigIntNullableWithAggregatesFilter<"buy_sell_pro_limit_open"> | bigint | number | null
    response_time?: StringWithAggregatesFilter<"buy_sell_pro_limit_open"> | string
    profit?: DecimalWithAggregatesFilter<"buy_sell_pro_limit_open"> | Decimal | DecimalJsLike | number | string
    api?: IntWithAggregatesFilter<"buy_sell_pro_limit_open"> | number
    device?: StringNullableWithAggregatesFilter<"buy_sell_pro_limit_open"> | string | null
    created_at?: DateTimeWithAggregatesFilter<"buy_sell_pro_limit_open"> | Date | string
    updated_at?: DateTimeNullableWithAggregatesFilter<"buy_sell_pro_limit_open"> | Date | string | null
  }

  export type deposit_historyWhereInput = {
    AND?: deposit_historyWhereInput | deposit_historyWhereInput[]
    OR?: deposit_historyWhereInput[]
    NOT?: deposit_historyWhereInput | deposit_historyWhereInput[]
    id?: IntFilter<"deposit_history"> | number
    date?: DateTimeFilter<"deposit_history"> | Date | string
    user_id?: StringFilter<"deposit_history"> | string
    coin_id?: StringFilter<"deposit_history"> | string
    chain_id?: IntFilter<"deposit_history"> | number
    memo?: StringFilter<"deposit_history"> | string
    address?: StringFilter<"deposit_history"> | string
    amount?: DecimalFilter<"deposit_history"> | Decimal | DecimalJsLike | number | string
    final_amount?: DecimalFilter<"deposit_history"> | Decimal | DecimalJsLike | number | string
    transaction_id?: StringFilter<"deposit_history"> | string
    status?: Enumdeposit_statusNullableFilter<"deposit_history"> | $Enums.deposit_status | null
  }

  export type deposit_historyOrderByWithRelationInput = {
    id?: SortOrder
    date?: SortOrder
    user_id?: SortOrder
    coin_id?: SortOrder
    chain_id?: SortOrder
    memo?: SortOrder
    address?: SortOrder
    amount?: SortOrder
    final_amount?: SortOrder
    transaction_id?: SortOrder
    status?: SortOrderInput | SortOrder
  }

  export type deposit_historyWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: deposit_historyWhereInput | deposit_historyWhereInput[]
    OR?: deposit_historyWhereInput[]
    NOT?: deposit_historyWhereInput | deposit_historyWhereInput[]
    date?: DateTimeFilter<"deposit_history"> | Date | string
    user_id?: StringFilter<"deposit_history"> | string
    coin_id?: StringFilter<"deposit_history"> | string
    chain_id?: IntFilter<"deposit_history"> | number
    memo?: StringFilter<"deposit_history"> | string
    address?: StringFilter<"deposit_history"> | string
    amount?: DecimalFilter<"deposit_history"> | Decimal | DecimalJsLike | number | string
    final_amount?: DecimalFilter<"deposit_history"> | Decimal | DecimalJsLike | number | string
    transaction_id?: StringFilter<"deposit_history"> | string
    status?: Enumdeposit_statusNullableFilter<"deposit_history"> | $Enums.deposit_status | null
  }, "id">

  export type deposit_historyOrderByWithAggregationInput = {
    id?: SortOrder
    date?: SortOrder
    user_id?: SortOrder
    coin_id?: SortOrder
    chain_id?: SortOrder
    memo?: SortOrder
    address?: SortOrder
    amount?: SortOrder
    final_amount?: SortOrder
    transaction_id?: SortOrder
    status?: SortOrderInput | SortOrder
    _count?: deposit_historyCountOrderByAggregateInput
    _avg?: deposit_historyAvgOrderByAggregateInput
    _max?: deposit_historyMaxOrderByAggregateInput
    _min?: deposit_historyMinOrderByAggregateInput
    _sum?: deposit_historySumOrderByAggregateInput
  }

  export type deposit_historyScalarWhereWithAggregatesInput = {
    AND?: deposit_historyScalarWhereWithAggregatesInput | deposit_historyScalarWhereWithAggregatesInput[]
    OR?: deposit_historyScalarWhereWithAggregatesInput[]
    NOT?: deposit_historyScalarWhereWithAggregatesInput | deposit_historyScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"deposit_history"> | number
    date?: DateTimeWithAggregatesFilter<"deposit_history"> | Date | string
    user_id?: StringWithAggregatesFilter<"deposit_history"> | string
    coin_id?: StringWithAggregatesFilter<"deposit_history"> | string
    chain_id?: IntWithAggregatesFilter<"deposit_history"> | number
    memo?: StringWithAggregatesFilter<"deposit_history"> | string
    address?: StringWithAggregatesFilter<"deposit_history"> | string
    amount?: DecimalWithAggregatesFilter<"deposit_history"> | Decimal | DecimalJsLike | number | string
    final_amount?: DecimalWithAggregatesFilter<"deposit_history"> | Decimal | DecimalJsLike | number | string
    transaction_id?: StringWithAggregatesFilter<"deposit_history"> | string
    status?: Enumdeposit_statusNullableWithAggregatesFilter<"deposit_history"> | $Enums.deposit_status | null
  }

  export type trade_feeWhereInput = {
    AND?: trade_feeWhereInput | trade_feeWhereInput[]
    OR?: trade_feeWhereInput[]
    NOT?: trade_feeWhereInput | trade_feeWhereInput[]
    id?: IntFilter<"trade_fee"> | number
    order_id?: StringFilter<"trade_fee"> | string
    user_id?: StringFilter<"trade_fee"> | string
    pair_id?: IntFilter<"trade_fee"> | number
    currency_id?: StringFilter<"trade_fee"> | string
    amount?: DecimalFilter<"trade_fee"> | Decimal | DecimalJsLike | number | string
    fee?: DecimalFilter<"trade_fee"> | Decimal | DecimalJsLike | number | string
    created_at?: DateTimeFilter<"trade_fee"> | Date | string
  }

  export type trade_feeOrderByWithRelationInput = {
    id?: SortOrder
    order_id?: SortOrder
    user_id?: SortOrder
    pair_id?: SortOrder
    currency_id?: SortOrder
    amount?: SortOrder
    fee?: SortOrder
    created_at?: SortOrder
  }

  export type trade_feeWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: trade_feeWhereInput | trade_feeWhereInput[]
    OR?: trade_feeWhereInput[]
    NOT?: trade_feeWhereInput | trade_feeWhereInput[]
    order_id?: StringFilter<"trade_fee"> | string
    user_id?: StringFilter<"trade_fee"> | string
    pair_id?: IntFilter<"trade_fee"> | number
    currency_id?: StringFilter<"trade_fee"> | string
    amount?: DecimalFilter<"trade_fee"> | Decimal | DecimalJsLike | number | string
    fee?: DecimalFilter<"trade_fee"> | Decimal | DecimalJsLike | number | string
    created_at?: DateTimeFilter<"trade_fee"> | Date | string
  }, "id">

  export type trade_feeOrderByWithAggregationInput = {
    id?: SortOrder
    order_id?: SortOrder
    user_id?: SortOrder
    pair_id?: SortOrder
    currency_id?: SortOrder
    amount?: SortOrder
    fee?: SortOrder
    created_at?: SortOrder
    _count?: trade_feeCountOrderByAggregateInput
    _avg?: trade_feeAvgOrderByAggregateInput
    _max?: trade_feeMaxOrderByAggregateInput
    _min?: trade_feeMinOrderByAggregateInput
    _sum?: trade_feeSumOrderByAggregateInput
  }

  export type trade_feeScalarWhereWithAggregatesInput = {
    AND?: trade_feeScalarWhereWithAggregatesInput | trade_feeScalarWhereWithAggregatesInput[]
    OR?: trade_feeScalarWhereWithAggregatesInput[]
    NOT?: trade_feeScalarWhereWithAggregatesInput | trade_feeScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"trade_fee"> | number
    order_id?: StringWithAggregatesFilter<"trade_fee"> | string
    user_id?: StringWithAggregatesFilter<"trade_fee"> | string
    pair_id?: IntWithAggregatesFilter<"trade_fee"> | number
    currency_id?: StringWithAggregatesFilter<"trade_fee"> | string
    amount?: DecimalWithAggregatesFilter<"trade_fee"> | Decimal | DecimalJsLike | number | string
    fee?: DecimalWithAggregatesFilter<"trade_fee"> | Decimal | DecimalJsLike | number | string
    created_at?: DateTimeWithAggregatesFilter<"trade_fee"> | Date | string
  }

  export type user_walletWhereInput = {
    AND?: user_walletWhereInput | user_walletWhereInput[]
    OR?: user_walletWhereInput[]
    NOT?: user_walletWhereInput | user_walletWhereInput[]
    id?: IntFilter<"user_wallet"> | number
    user_id?: StringFilter<"user_wallet"> | string
    chain_id?: IntFilter<"user_wallet"> | number
    evm_compatible?: Enumevm_enumFilter<"user_wallet"> | $Enums.evm_enum
    memo?: StringFilter<"user_wallet"> | string
    address?: StringFilter<"user_wallet"> | string
  }

  export type user_walletOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    chain_id?: SortOrder
    evm_compatible?: SortOrder
    memo?: SortOrder
    address?: SortOrder
  }

  export type user_walletWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    user_id_chain_id?: user_walletUser_idChain_idCompoundUniqueInput
    AND?: user_walletWhereInput | user_walletWhereInput[]
    OR?: user_walletWhereInput[]
    NOT?: user_walletWhereInput | user_walletWhereInput[]
    user_id?: StringFilter<"user_wallet"> | string
    chain_id?: IntFilter<"user_wallet"> | number
    evm_compatible?: Enumevm_enumFilter<"user_wallet"> | $Enums.evm_enum
    memo?: StringFilter<"user_wallet"> | string
    address?: StringFilter<"user_wallet"> | string
  }, "id" | "user_id_chain_id">

  export type user_walletOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    chain_id?: SortOrder
    evm_compatible?: SortOrder
    memo?: SortOrder
    address?: SortOrder
    _count?: user_walletCountOrderByAggregateInput
    _avg?: user_walletAvgOrderByAggregateInput
    _max?: user_walletMaxOrderByAggregateInput
    _min?: user_walletMinOrderByAggregateInput
    _sum?: user_walletSumOrderByAggregateInput
  }

  export type user_walletScalarWhereWithAggregatesInput = {
    AND?: user_walletScalarWhereWithAggregatesInput | user_walletScalarWhereWithAggregatesInput[]
    OR?: user_walletScalarWhereWithAggregatesInput[]
    NOT?: user_walletScalarWhereWithAggregatesInput | user_walletScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"user_wallet"> | number
    user_id?: StringWithAggregatesFilter<"user_wallet"> | string
    chain_id?: IntWithAggregatesFilter<"user_wallet"> | number
    evm_compatible?: Enumevm_enumWithAggregatesFilter<"user_wallet"> | $Enums.evm_enum
    memo?: StringWithAggregatesFilter<"user_wallet"> | string
    address?: StringWithAggregatesFilter<"user_wallet"> | string
  }

  export type users_transactionsWhereInput = {
    AND?: users_transactionsWhereInput | users_transactionsWhereInput[]
    OR?: users_transactionsWhereInput[]
    NOT?: users_transactionsWhereInput | users_transactionsWhereInput[]
    id?: IntFilter<"users_transactions"> | number
    user_id?: StringFilter<"users_transactions"> | string
    coin_id?: StringFilter<"users_transactions"> | string
    amount?: DecimalFilter<"users_transactions"> | Decimal | DecimalJsLike | number | string
    opening?: DecimalFilter<"users_transactions"> | Decimal | DecimalJsLike | number | string
    closing?: DecimalFilter<"users_transactions"> | Decimal | DecimalJsLike | number | string
    order_id?: StringNullableFilter<"users_transactions"> | string | null
    type?: Enumtransaction_typeFilter<"users_transactions"> | $Enums.transaction_type
    remarks?: Enumremarks_enumFilter<"users_transactions"> | $Enums.remarks_enum
    description?: StringNullableFilter<"users_transactions"> | string | null
    date_time?: DateTimeFilter<"users_transactions"> | Date | string
  }

  export type users_transactionsOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    coin_id?: SortOrder
    amount?: SortOrder
    opening?: SortOrder
    closing?: SortOrder
    order_id?: SortOrderInput | SortOrder
    type?: SortOrder
    remarks?: SortOrder
    description?: SortOrderInput | SortOrder
    date_time?: SortOrder
  }

  export type users_transactionsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: users_transactionsWhereInput | users_transactionsWhereInput[]
    OR?: users_transactionsWhereInput[]
    NOT?: users_transactionsWhereInput | users_transactionsWhereInput[]
    user_id?: StringFilter<"users_transactions"> | string
    coin_id?: StringFilter<"users_transactions"> | string
    amount?: DecimalFilter<"users_transactions"> | Decimal | DecimalJsLike | number | string
    opening?: DecimalFilter<"users_transactions"> | Decimal | DecimalJsLike | number | string
    closing?: DecimalFilter<"users_transactions"> | Decimal | DecimalJsLike | number | string
    order_id?: StringNullableFilter<"users_transactions"> | string | null
    type?: Enumtransaction_typeFilter<"users_transactions"> | $Enums.transaction_type
    remarks?: Enumremarks_enumFilter<"users_transactions"> | $Enums.remarks_enum
    description?: StringNullableFilter<"users_transactions"> | string | null
    date_time?: DateTimeFilter<"users_transactions"> | Date | string
  }, "id">

  export type users_transactionsOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    coin_id?: SortOrder
    amount?: SortOrder
    opening?: SortOrder
    closing?: SortOrder
    order_id?: SortOrderInput | SortOrder
    type?: SortOrder
    remarks?: SortOrder
    description?: SortOrderInput | SortOrder
    date_time?: SortOrder
    _count?: users_transactionsCountOrderByAggregateInput
    _avg?: users_transactionsAvgOrderByAggregateInput
    _max?: users_transactionsMaxOrderByAggregateInput
    _min?: users_transactionsMinOrderByAggregateInput
    _sum?: users_transactionsSumOrderByAggregateInput
  }

  export type users_transactionsScalarWhereWithAggregatesInput = {
    AND?: users_transactionsScalarWhereWithAggregatesInput | users_transactionsScalarWhereWithAggregatesInput[]
    OR?: users_transactionsScalarWhereWithAggregatesInput[]
    NOT?: users_transactionsScalarWhereWithAggregatesInput | users_transactionsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"users_transactions"> | number
    user_id?: StringWithAggregatesFilter<"users_transactions"> | string
    coin_id?: StringWithAggregatesFilter<"users_transactions"> | string
    amount?: DecimalWithAggregatesFilter<"users_transactions"> | Decimal | DecimalJsLike | number | string
    opening?: DecimalWithAggregatesFilter<"users_transactions"> | Decimal | DecimalJsLike | number | string
    closing?: DecimalWithAggregatesFilter<"users_transactions"> | Decimal | DecimalJsLike | number | string
    order_id?: StringNullableWithAggregatesFilter<"users_transactions"> | string | null
    type?: Enumtransaction_typeWithAggregatesFilter<"users_transactions"> | $Enums.transaction_type
    remarks?: Enumremarks_enumWithAggregatesFilter<"users_transactions"> | $Enums.remarks_enum
    description?: StringNullableWithAggregatesFilter<"users_transactions"> | string | null
    date_time?: DateTimeWithAggregatesFilter<"users_transactions"> | Date | string
  }

  export type withdrawl_historyWhereInput = {
    AND?: withdrawl_historyWhereInput | withdrawl_historyWhereInput[]
    OR?: withdrawl_historyWhereInput[]
    NOT?: withdrawl_historyWhereInput | withdrawl_historyWhereInput[]
    id?: IntFilter<"withdrawl_history"> | number
    date?: DateTimeFilter<"withdrawl_history"> | Date | string
    user_id?: StringFilter<"withdrawl_history"> | string
    coin_id?: StringFilter<"withdrawl_history"> | string
    chain_id?: IntFilter<"withdrawl_history"> | number
    memo?: StringFilter<"withdrawl_history"> | string
    address?: StringFilter<"withdrawl_history"> | string
    destination_tag?: StringFilter<"withdrawl_history"> | string
    amount?: DecimalFilter<"withdrawl_history"> | Decimal | DecimalJsLike | number | string
    fiat_amount?: DecimalFilter<"withdrawl_history"> | Decimal | DecimalJsLike | number | string
    fees?: DecimalFilter<"withdrawl_history"> | Decimal | DecimalJsLike | number | string
    final_amount?: DecimalFilter<"withdrawl_history"> | Decimal | DecimalJsLike | number | string
    transaction_id?: StringNullableFilter<"withdrawl_history"> | string | null
    status?: Enumdeposit_statusNullableFilter<"withdrawl_history"> | $Enums.deposit_status | null
    created_at?: DateTimeFilter<"withdrawl_history"> | Date | string
  }

  export type withdrawl_historyOrderByWithRelationInput = {
    id?: SortOrder
    date?: SortOrder
    user_id?: SortOrder
    coin_id?: SortOrder
    chain_id?: SortOrder
    memo?: SortOrder
    address?: SortOrder
    destination_tag?: SortOrder
    amount?: SortOrder
    fiat_amount?: SortOrder
    fees?: SortOrder
    final_amount?: SortOrder
    transaction_id?: SortOrderInput | SortOrder
    status?: SortOrderInput | SortOrder
    created_at?: SortOrder
  }

  export type withdrawl_historyWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    coin_id_chain_id_date_user_id?: withdrawl_historyCoin_idChain_idDateUser_idCompoundUniqueInput
    AND?: withdrawl_historyWhereInput | withdrawl_historyWhereInput[]
    OR?: withdrawl_historyWhereInput[]
    NOT?: withdrawl_historyWhereInput | withdrawl_historyWhereInput[]
    date?: DateTimeFilter<"withdrawl_history"> | Date | string
    user_id?: StringFilter<"withdrawl_history"> | string
    coin_id?: StringFilter<"withdrawl_history"> | string
    chain_id?: IntFilter<"withdrawl_history"> | number
    memo?: StringFilter<"withdrawl_history"> | string
    address?: StringFilter<"withdrawl_history"> | string
    destination_tag?: StringFilter<"withdrawl_history"> | string
    amount?: DecimalFilter<"withdrawl_history"> | Decimal | DecimalJsLike | number | string
    fiat_amount?: DecimalFilter<"withdrawl_history"> | Decimal | DecimalJsLike | number | string
    fees?: DecimalFilter<"withdrawl_history"> | Decimal | DecimalJsLike | number | string
    final_amount?: DecimalFilter<"withdrawl_history"> | Decimal | DecimalJsLike | number | string
    transaction_id?: StringNullableFilter<"withdrawl_history"> | string | null
    status?: Enumdeposit_statusNullableFilter<"withdrawl_history"> | $Enums.deposit_status | null
    created_at?: DateTimeFilter<"withdrawl_history"> | Date | string
  }, "id" | "coin_id_chain_id_date_user_id">

  export type withdrawl_historyOrderByWithAggregationInput = {
    id?: SortOrder
    date?: SortOrder
    user_id?: SortOrder
    coin_id?: SortOrder
    chain_id?: SortOrder
    memo?: SortOrder
    address?: SortOrder
    destination_tag?: SortOrder
    amount?: SortOrder
    fiat_amount?: SortOrder
    fees?: SortOrder
    final_amount?: SortOrder
    transaction_id?: SortOrderInput | SortOrder
    status?: SortOrderInput | SortOrder
    created_at?: SortOrder
    _count?: withdrawl_historyCountOrderByAggregateInput
    _avg?: withdrawl_historyAvgOrderByAggregateInput
    _max?: withdrawl_historyMaxOrderByAggregateInput
    _min?: withdrawl_historyMinOrderByAggregateInput
    _sum?: withdrawl_historySumOrderByAggregateInput
  }

  export type withdrawl_historyScalarWhereWithAggregatesInput = {
    AND?: withdrawl_historyScalarWhereWithAggregatesInput | withdrawl_historyScalarWhereWithAggregatesInput[]
    OR?: withdrawl_historyScalarWhereWithAggregatesInput[]
    NOT?: withdrawl_historyScalarWhereWithAggregatesInput | withdrawl_historyScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"withdrawl_history"> | number
    date?: DateTimeWithAggregatesFilter<"withdrawl_history"> | Date | string
    user_id?: StringWithAggregatesFilter<"withdrawl_history"> | string
    coin_id?: StringWithAggregatesFilter<"withdrawl_history"> | string
    chain_id?: IntWithAggregatesFilter<"withdrawl_history"> | number
    memo?: StringWithAggregatesFilter<"withdrawl_history"> | string
    address?: StringWithAggregatesFilter<"withdrawl_history"> | string
    destination_tag?: StringWithAggregatesFilter<"withdrawl_history"> | string
    amount?: DecimalWithAggregatesFilter<"withdrawl_history"> | Decimal | DecimalJsLike | number | string
    fiat_amount?: DecimalWithAggregatesFilter<"withdrawl_history"> | Decimal | DecimalJsLike | number | string
    fees?: DecimalWithAggregatesFilter<"withdrawl_history"> | Decimal | DecimalJsLike | number | string
    final_amount?: DecimalWithAggregatesFilter<"withdrawl_history"> | Decimal | DecimalJsLike | number | string
    transaction_id?: StringNullableWithAggregatesFilter<"withdrawl_history"> | string | null
    status?: Enumdeposit_statusNullableWithAggregatesFilter<"withdrawl_history"> | $Enums.deposit_status | null
    created_at?: DateTimeWithAggregatesFilter<"withdrawl_history"> | Date | string
  }

  export type activity_logsCreateInput = {
    user_id: string
    ip_address: string
    activity_type: string
    device_type: string
    device_info: string
    location?: string | null
    timestamp?: Date | string
  }

  export type activity_logsUncheckedCreateInput = {
    id?: number
    user_id: string
    ip_address: string
    activity_type: string
    device_type: string
    device_info: string
    location?: string | null
    timestamp?: Date | string
  }

  export type activity_logsUpdateInput = {
    user_id?: StringFieldUpdateOperationsInput | string
    ip_address?: StringFieldUpdateOperationsInput | string
    activity_type?: StringFieldUpdateOperationsInput | string
    device_type?: StringFieldUpdateOperationsInput | string
    device_info?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type activity_logsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: StringFieldUpdateOperationsInput | string
    ip_address?: StringFieldUpdateOperationsInput | string
    activity_type?: StringFieldUpdateOperationsInput | string
    device_type?: StringFieldUpdateOperationsInput | string
    device_info?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type activity_logsCreateManyInput = {
    id?: number
    user_id: string
    ip_address: string
    activity_type: string
    device_type: string
    device_info: string
    location?: string | null
    timestamp?: Date | string
  }

  export type activity_logsUpdateManyMutationInput = {
    user_id?: StringFieldUpdateOperationsInput | string
    ip_address?: StringFieldUpdateOperationsInput | string
    activity_type?: StringFieldUpdateOperationsInput | string
    device_type?: StringFieldUpdateOperationsInput | string
    device_info?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type activity_logsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: StringFieldUpdateOperationsInput | string
    ip_address?: StringFieldUpdateOperationsInput | string
    activity_type?: StringFieldUpdateOperationsInput | string
    device_type?: StringFieldUpdateOperationsInput | string
    device_info?: StringFieldUpdateOperationsInput | string
    location?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type balancesCreateInput = {
    user_id: string
    currency_id: string
    main_balance?: Decimal | DecimalJsLike | number | string
    locked_balance?: Decimal | DecimalJsLike | number | string
    current_balance?: Decimal | DecimalJsLike | number | string
    updated_at?: Date | string | null
    created_at?: Date | string
  }

  export type balancesUncheckedCreateInput = {
    id?: number
    user_id: string
    currency_id: string
    main_balance?: Decimal | DecimalJsLike | number | string
    locked_balance?: Decimal | DecimalJsLike | number | string
    current_balance?: Decimal | DecimalJsLike | number | string
    updated_at?: Date | string | null
    created_at?: Date | string
  }

  export type balancesUpdateInput = {
    user_id?: StringFieldUpdateOperationsInput | string
    currency_id?: StringFieldUpdateOperationsInput | string
    main_balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    locked_balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    current_balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type balancesUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: StringFieldUpdateOperationsInput | string
    currency_id?: StringFieldUpdateOperationsInput | string
    main_balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    locked_balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    current_balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type balancesCreateManyInput = {
    id?: number
    user_id: string
    currency_id: string
    main_balance?: Decimal | DecimalJsLike | number | string
    locked_balance?: Decimal | DecimalJsLike | number | string
    current_balance?: Decimal | DecimalJsLike | number | string
    updated_at?: Date | string | null
    created_at?: Date | string
  }

  export type balancesUpdateManyMutationInput = {
    user_id?: StringFieldUpdateOperationsInput | string
    currency_id?: StringFieldUpdateOperationsInput | string
    main_balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    locked_balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    current_balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type balancesUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: StringFieldUpdateOperationsInput | string
    currency_id?: StringFieldUpdateOperationsInput | string
    main_balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    locked_balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    current_balance?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type buy_sell_order_responseCreateInput = {
    order_id: string
    api_order_id?: string
    response?: string | null
  }

  export type buy_sell_order_responseUncheckedCreateInput = {
    id?: number
    order_id: string
    api_order_id?: string
    response?: string | null
  }

  export type buy_sell_order_responseUpdateInput = {
    order_id?: StringFieldUpdateOperationsInput | string
    api_order_id?: StringFieldUpdateOperationsInput | string
    response?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type buy_sell_order_responseUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    order_id?: StringFieldUpdateOperationsInput | string
    api_order_id?: StringFieldUpdateOperationsInput | string
    response?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type buy_sell_order_responseCreateManyInput = {
    id?: number
    order_id: string
    api_order_id?: string
    response?: string | null
  }

  export type buy_sell_order_responseUpdateManyMutationInput = {
    order_id?: StringFieldUpdateOperationsInput | string
    api_order_id?: StringFieldUpdateOperationsInput | string
    response?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type buy_sell_order_responseUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    order_id?: StringFieldUpdateOperationsInput | string
    api_order_id?: StringFieldUpdateOperationsInput | string
    response?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type buy_sell_pro_in_orderCreateInput = {
    user_id: string
    pair_id: string
    type: $Enums.order_side
    base_quantity: Decimal | DecimalJsLike | number | string
    quote_quantity: Decimal | DecimalJsLike | number | string
    executed_base_quantity?: Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: Decimal | DecimalJsLike | number | string
    order_price?: Decimal | DecimalJsLike | number | string
    executed_base_after_fees?: Decimal | DecimalJsLike | number | string
    executed_quote_after_fees?: Decimal | DecimalJsLike | number | string
    order_id: string
    api_order_id?: string
    order_type: $Enums.order_type_enum
    status?: string
    trade_id: bigint | number
    api_id?: bigint | number
    date_time?: bigint | number | null
    buy_sell_fees: Decimal | DecimalJsLike | number | string
    stop_limit_price?: Decimal | DecimalJsLike | number | string
    api?: string
    device?: string
  }

  export type buy_sell_pro_in_orderUncheckedCreateInput = {
    id?: number
    user_id: string
    pair_id: string
    type: $Enums.order_side
    base_quantity: Decimal | DecimalJsLike | number | string
    quote_quantity: Decimal | DecimalJsLike | number | string
    executed_base_quantity?: Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: Decimal | DecimalJsLike | number | string
    order_price?: Decimal | DecimalJsLike | number | string
    executed_base_after_fees?: Decimal | DecimalJsLike | number | string
    executed_quote_after_fees?: Decimal | DecimalJsLike | number | string
    order_id: string
    api_order_id?: string
    order_type: $Enums.order_type_enum
    status?: string
    trade_id: bigint | number
    api_id?: bigint | number
    date_time?: bigint | number | null
    buy_sell_fees: Decimal | DecimalJsLike | number | string
    stop_limit_price?: Decimal | DecimalJsLike | number | string
    api?: string
    device?: string
  }

  export type buy_sell_pro_in_orderUpdateInput = {
    user_id?: StringFieldUpdateOperationsInput | string
    pair_id?: StringFieldUpdateOperationsInput | string
    type?: Enumorder_sideFieldUpdateOperationsInput | $Enums.order_side
    base_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quote_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_base_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_base_after_fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_quote_after_fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_id?: StringFieldUpdateOperationsInput | string
    api_order_id?: StringFieldUpdateOperationsInput | string
    order_type?: Enumorder_type_enumFieldUpdateOperationsInput | $Enums.order_type_enum
    status?: StringFieldUpdateOperationsInput | string
    trade_id?: BigIntFieldUpdateOperationsInput | bigint | number
    api_id?: BigIntFieldUpdateOperationsInput | bigint | number
    date_time?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    buy_sell_fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    stop_limit_price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    api?: StringFieldUpdateOperationsInput | string
    device?: StringFieldUpdateOperationsInput | string
  }

  export type buy_sell_pro_in_orderUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: StringFieldUpdateOperationsInput | string
    pair_id?: StringFieldUpdateOperationsInput | string
    type?: Enumorder_sideFieldUpdateOperationsInput | $Enums.order_side
    base_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quote_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_base_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_base_after_fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_quote_after_fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_id?: StringFieldUpdateOperationsInput | string
    api_order_id?: StringFieldUpdateOperationsInput | string
    order_type?: Enumorder_type_enumFieldUpdateOperationsInput | $Enums.order_type_enum
    status?: StringFieldUpdateOperationsInput | string
    trade_id?: BigIntFieldUpdateOperationsInput | bigint | number
    api_id?: BigIntFieldUpdateOperationsInput | bigint | number
    date_time?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    buy_sell_fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    stop_limit_price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    api?: StringFieldUpdateOperationsInput | string
    device?: StringFieldUpdateOperationsInput | string
  }

  export type buy_sell_pro_in_orderCreateManyInput = {
    id?: number
    user_id: string
    pair_id: string
    type: $Enums.order_side
    base_quantity: Decimal | DecimalJsLike | number | string
    quote_quantity: Decimal | DecimalJsLike | number | string
    executed_base_quantity?: Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: Decimal | DecimalJsLike | number | string
    order_price?: Decimal | DecimalJsLike | number | string
    executed_base_after_fees?: Decimal | DecimalJsLike | number | string
    executed_quote_after_fees?: Decimal | DecimalJsLike | number | string
    order_id: string
    api_order_id?: string
    order_type: $Enums.order_type_enum
    status?: string
    trade_id: bigint | number
    api_id?: bigint | number
    date_time?: bigint | number | null
    buy_sell_fees: Decimal | DecimalJsLike | number | string
    stop_limit_price?: Decimal | DecimalJsLike | number | string
    api?: string
    device?: string
  }

  export type buy_sell_pro_in_orderUpdateManyMutationInput = {
    user_id?: StringFieldUpdateOperationsInput | string
    pair_id?: StringFieldUpdateOperationsInput | string
    type?: Enumorder_sideFieldUpdateOperationsInput | $Enums.order_side
    base_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quote_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_base_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_base_after_fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_quote_after_fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_id?: StringFieldUpdateOperationsInput | string
    api_order_id?: StringFieldUpdateOperationsInput | string
    order_type?: Enumorder_type_enumFieldUpdateOperationsInput | $Enums.order_type_enum
    status?: StringFieldUpdateOperationsInput | string
    trade_id?: BigIntFieldUpdateOperationsInput | bigint | number
    api_id?: BigIntFieldUpdateOperationsInput | bigint | number
    date_time?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    buy_sell_fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    stop_limit_price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    api?: StringFieldUpdateOperationsInput | string
    device?: StringFieldUpdateOperationsInput | string
  }

  export type buy_sell_pro_in_orderUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: StringFieldUpdateOperationsInput | string
    pair_id?: StringFieldUpdateOperationsInput | string
    type?: Enumorder_sideFieldUpdateOperationsInput | $Enums.order_side
    base_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quote_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_base_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_base_after_fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_quote_after_fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_id?: StringFieldUpdateOperationsInput | string
    api_order_id?: StringFieldUpdateOperationsInput | string
    order_type?: Enumorder_type_enumFieldUpdateOperationsInput | $Enums.order_type_enum
    status?: StringFieldUpdateOperationsInput | string
    trade_id?: BigIntFieldUpdateOperationsInput | bigint | number
    api_id?: BigIntFieldUpdateOperationsInput | bigint | number
    date_time?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    buy_sell_fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    stop_limit_price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    api?: StringFieldUpdateOperationsInput | string
    device?: StringFieldUpdateOperationsInput | string
  }

  export type buy_sell_pro_limit_openCreateInput = {
    user_id: string
    pair_id: number
    type: $Enums.order_side
    base_quantity: Decimal | DecimalJsLike | number | string
    quote_quantity: Decimal | DecimalJsLike | number | string
    order_price: Decimal | DecimalJsLike | number | string
    executed_base_quantity: Decimal | DecimalJsLike | number | string
    executed_quote_quantity: Decimal | DecimalJsLike | number | string
    stop_limit_price?: Decimal | DecimalJsLike | number | string
    oco_stop_limit_price?: Decimal | DecimalJsLike | number | string | null
    final_amount?: Decimal | DecimalJsLike | number | string
    order_id: string
    api_order_id?: string
    order_type: $Enums.order_type_enum
    buy_sell_fees?: Decimal | DecimalJsLike | number | string
    fee_currency?: string | null
    status?: string
    api_id: string
    response?: string | null
    trade_id?: bigint | number
    account_id: string
    date_time?: bigint | number | null
    cancelled_date_time?: bigint | number | null
    response_time?: string
    profit?: Decimal | DecimalJsLike | number | string
    api?: number
    device?: string | null
    created_at?: Date | string
    updated_at?: Date | string | null
  }

  export type buy_sell_pro_limit_openUncheckedCreateInput = {
    id?: number
    user_id: string
    pair_id: number
    type: $Enums.order_side
    base_quantity: Decimal | DecimalJsLike | number | string
    quote_quantity: Decimal | DecimalJsLike | number | string
    order_price: Decimal | DecimalJsLike | number | string
    executed_base_quantity: Decimal | DecimalJsLike | number | string
    executed_quote_quantity: Decimal | DecimalJsLike | number | string
    stop_limit_price?: Decimal | DecimalJsLike | number | string
    oco_stop_limit_price?: Decimal | DecimalJsLike | number | string | null
    final_amount?: Decimal | DecimalJsLike | number | string
    order_id: string
    api_order_id?: string
    order_type: $Enums.order_type_enum
    buy_sell_fees?: Decimal | DecimalJsLike | number | string
    fee_currency?: string | null
    status?: string
    api_id: string
    response?: string | null
    trade_id?: bigint | number
    account_id: string
    date_time?: bigint | number | null
    cancelled_date_time?: bigint | number | null
    response_time?: string
    profit?: Decimal | DecimalJsLike | number | string
    api?: number
    device?: string | null
    created_at?: Date | string
    updated_at?: Date | string | null
  }

  export type buy_sell_pro_limit_openUpdateInput = {
    user_id?: StringFieldUpdateOperationsInput | string
    pair_id?: IntFieldUpdateOperationsInput | number
    type?: Enumorder_sideFieldUpdateOperationsInput | $Enums.order_side
    base_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quote_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_base_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    stop_limit_price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    oco_stop_limit_price?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    final_amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_id?: StringFieldUpdateOperationsInput | string
    api_order_id?: StringFieldUpdateOperationsInput | string
    order_type?: Enumorder_type_enumFieldUpdateOperationsInput | $Enums.order_type_enum
    buy_sell_fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    fee_currency?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    api_id?: StringFieldUpdateOperationsInput | string
    response?: NullableStringFieldUpdateOperationsInput | string | null
    trade_id?: BigIntFieldUpdateOperationsInput | bigint | number
    account_id?: StringFieldUpdateOperationsInput | string
    date_time?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    cancelled_date_time?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    response_time?: StringFieldUpdateOperationsInput | string
    profit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    api?: IntFieldUpdateOperationsInput | number
    device?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type buy_sell_pro_limit_openUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: StringFieldUpdateOperationsInput | string
    pair_id?: IntFieldUpdateOperationsInput | number
    type?: Enumorder_sideFieldUpdateOperationsInput | $Enums.order_side
    base_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quote_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_base_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    stop_limit_price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    oco_stop_limit_price?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    final_amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_id?: StringFieldUpdateOperationsInput | string
    api_order_id?: StringFieldUpdateOperationsInput | string
    order_type?: Enumorder_type_enumFieldUpdateOperationsInput | $Enums.order_type_enum
    buy_sell_fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    fee_currency?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    api_id?: StringFieldUpdateOperationsInput | string
    response?: NullableStringFieldUpdateOperationsInput | string | null
    trade_id?: BigIntFieldUpdateOperationsInput | bigint | number
    account_id?: StringFieldUpdateOperationsInput | string
    date_time?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    cancelled_date_time?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    response_time?: StringFieldUpdateOperationsInput | string
    profit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    api?: IntFieldUpdateOperationsInput | number
    device?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type buy_sell_pro_limit_openCreateManyInput = {
    id?: number
    user_id: string
    pair_id: number
    type: $Enums.order_side
    base_quantity: Decimal | DecimalJsLike | number | string
    quote_quantity: Decimal | DecimalJsLike | number | string
    order_price: Decimal | DecimalJsLike | number | string
    executed_base_quantity: Decimal | DecimalJsLike | number | string
    executed_quote_quantity: Decimal | DecimalJsLike | number | string
    stop_limit_price?: Decimal | DecimalJsLike | number | string
    oco_stop_limit_price?: Decimal | DecimalJsLike | number | string | null
    final_amount?: Decimal | DecimalJsLike | number | string
    order_id: string
    api_order_id?: string
    order_type: $Enums.order_type_enum
    buy_sell_fees?: Decimal | DecimalJsLike | number | string
    fee_currency?: string | null
    status?: string
    api_id: string
    response?: string | null
    trade_id?: bigint | number
    account_id: string
    date_time?: bigint | number | null
    cancelled_date_time?: bigint | number | null
    response_time?: string
    profit?: Decimal | DecimalJsLike | number | string
    api?: number
    device?: string | null
    created_at?: Date | string
    updated_at?: Date | string | null
  }

  export type buy_sell_pro_limit_openUpdateManyMutationInput = {
    user_id?: StringFieldUpdateOperationsInput | string
    pair_id?: IntFieldUpdateOperationsInput | number
    type?: Enumorder_sideFieldUpdateOperationsInput | $Enums.order_side
    base_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quote_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_base_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    stop_limit_price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    oco_stop_limit_price?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    final_amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_id?: StringFieldUpdateOperationsInput | string
    api_order_id?: StringFieldUpdateOperationsInput | string
    order_type?: Enumorder_type_enumFieldUpdateOperationsInput | $Enums.order_type_enum
    buy_sell_fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    fee_currency?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    api_id?: StringFieldUpdateOperationsInput | string
    response?: NullableStringFieldUpdateOperationsInput | string | null
    trade_id?: BigIntFieldUpdateOperationsInput | bigint | number
    account_id?: StringFieldUpdateOperationsInput | string
    date_time?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    cancelled_date_time?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    response_time?: StringFieldUpdateOperationsInput | string
    profit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    api?: IntFieldUpdateOperationsInput | number
    device?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type buy_sell_pro_limit_openUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: StringFieldUpdateOperationsInput | string
    pair_id?: IntFieldUpdateOperationsInput | number
    type?: Enumorder_sideFieldUpdateOperationsInput | $Enums.order_side
    base_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    quote_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_base_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    executed_quote_quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    stop_limit_price?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    oco_stop_limit_price?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    final_amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_id?: StringFieldUpdateOperationsInput | string
    api_order_id?: StringFieldUpdateOperationsInput | string
    order_type?: Enumorder_type_enumFieldUpdateOperationsInput | $Enums.order_type_enum
    buy_sell_fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    fee_currency?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    api_id?: StringFieldUpdateOperationsInput | string
    response?: NullableStringFieldUpdateOperationsInput | string | null
    trade_id?: BigIntFieldUpdateOperationsInput | bigint | number
    account_id?: StringFieldUpdateOperationsInput | string
    date_time?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    cancelled_date_time?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    response_time?: StringFieldUpdateOperationsInput | string
    profit?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    api?: IntFieldUpdateOperationsInput | number
    device?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    updated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type deposit_historyCreateInput = {
    date: Date | string
    user_id: string
    coin_id: string
    chain_id: number
    memo: string
    address: string
    amount: Decimal | DecimalJsLike | number | string
    final_amount: Decimal | DecimalJsLike | number | string
    transaction_id: string
    status?: $Enums.deposit_status | null
  }

  export type deposit_historyUncheckedCreateInput = {
    id?: number
    date: Date | string
    user_id: string
    coin_id: string
    chain_id: number
    memo: string
    address: string
    amount: Decimal | DecimalJsLike | number | string
    final_amount: Decimal | DecimalJsLike | number | string
    transaction_id: string
    status?: $Enums.deposit_status | null
  }

  export type deposit_historyUpdateInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    user_id?: StringFieldUpdateOperationsInput | string
    coin_id?: StringFieldUpdateOperationsInput | string
    chain_id?: IntFieldUpdateOperationsInput | number
    memo?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    final_amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: NullableEnumdeposit_statusFieldUpdateOperationsInput | $Enums.deposit_status | null
  }

  export type deposit_historyUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    user_id?: StringFieldUpdateOperationsInput | string
    coin_id?: StringFieldUpdateOperationsInput | string
    chain_id?: IntFieldUpdateOperationsInput | number
    memo?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    final_amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: NullableEnumdeposit_statusFieldUpdateOperationsInput | $Enums.deposit_status | null
  }

  export type deposit_historyCreateManyInput = {
    id?: number
    date: Date | string
    user_id: string
    coin_id: string
    chain_id: number
    memo: string
    address: string
    amount: Decimal | DecimalJsLike | number | string
    final_amount: Decimal | DecimalJsLike | number | string
    transaction_id: string
    status?: $Enums.deposit_status | null
  }

  export type deposit_historyUpdateManyMutationInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    user_id?: StringFieldUpdateOperationsInput | string
    coin_id?: StringFieldUpdateOperationsInput | string
    chain_id?: IntFieldUpdateOperationsInput | number
    memo?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    final_amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: NullableEnumdeposit_statusFieldUpdateOperationsInput | $Enums.deposit_status | null
  }

  export type deposit_historyUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    user_id?: StringFieldUpdateOperationsInput | string
    coin_id?: StringFieldUpdateOperationsInput | string
    chain_id?: IntFieldUpdateOperationsInput | number
    memo?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    final_amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    transaction_id?: StringFieldUpdateOperationsInput | string
    status?: NullableEnumdeposit_statusFieldUpdateOperationsInput | $Enums.deposit_status | null
  }

  export type trade_feeCreateInput = {
    order_id: string
    user_id: string
    pair_id: number
    currency_id: string
    amount: Decimal | DecimalJsLike | number | string
    fee: Decimal | DecimalJsLike | number | string
    created_at?: Date | string
  }

  export type trade_feeUncheckedCreateInput = {
    id?: number
    order_id: string
    user_id: string
    pair_id: number
    currency_id: string
    amount: Decimal | DecimalJsLike | number | string
    fee: Decimal | DecimalJsLike | number | string
    created_at?: Date | string
  }

  export type trade_feeUpdateInput = {
    order_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    pair_id?: IntFieldUpdateOperationsInput | number
    currency_id?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    fee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type trade_feeUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    order_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    pair_id?: IntFieldUpdateOperationsInput | number
    currency_id?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    fee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type trade_feeCreateManyInput = {
    id?: number
    order_id: string
    user_id: string
    pair_id: number
    currency_id: string
    amount: Decimal | DecimalJsLike | number | string
    fee: Decimal | DecimalJsLike | number | string
    created_at?: Date | string
  }

  export type trade_feeUpdateManyMutationInput = {
    order_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    pair_id?: IntFieldUpdateOperationsInput | number
    currency_id?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    fee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type trade_feeUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    order_id?: StringFieldUpdateOperationsInput | string
    user_id?: StringFieldUpdateOperationsInput | string
    pair_id?: IntFieldUpdateOperationsInput | number
    currency_id?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    fee?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type user_walletCreateInput = {
    user_id: string
    chain_id: number
    evm_compatible?: $Enums.evm_enum
    memo: string
    address: string
  }

  export type user_walletUncheckedCreateInput = {
    id?: number
    user_id: string
    chain_id: number
    evm_compatible?: $Enums.evm_enum
    memo: string
    address: string
  }

  export type user_walletUpdateInput = {
    user_id?: StringFieldUpdateOperationsInput | string
    chain_id?: IntFieldUpdateOperationsInput | number
    evm_compatible?: Enumevm_enumFieldUpdateOperationsInput | $Enums.evm_enum
    memo?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
  }

  export type user_walletUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: StringFieldUpdateOperationsInput | string
    chain_id?: IntFieldUpdateOperationsInput | number
    evm_compatible?: Enumevm_enumFieldUpdateOperationsInput | $Enums.evm_enum
    memo?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
  }

  export type user_walletCreateManyInput = {
    id?: number
    user_id: string
    chain_id: number
    evm_compatible?: $Enums.evm_enum
    memo: string
    address: string
  }

  export type user_walletUpdateManyMutationInput = {
    user_id?: StringFieldUpdateOperationsInput | string
    chain_id?: IntFieldUpdateOperationsInput | number
    evm_compatible?: Enumevm_enumFieldUpdateOperationsInput | $Enums.evm_enum
    memo?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
  }

  export type user_walletUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: StringFieldUpdateOperationsInput | string
    chain_id?: IntFieldUpdateOperationsInput | number
    evm_compatible?: Enumevm_enumFieldUpdateOperationsInput | $Enums.evm_enum
    memo?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
  }

  export type users_transactionsCreateInput = {
    user_id: string
    coin_id: string
    amount: Decimal | DecimalJsLike | number | string
    opening: Decimal | DecimalJsLike | number | string
    closing: Decimal | DecimalJsLike | number | string
    order_id?: string | null
    type: $Enums.transaction_type
    remarks: $Enums.remarks_enum
    description?: string | null
    date_time?: Date | string
  }

  export type users_transactionsUncheckedCreateInput = {
    id?: number
    user_id: string
    coin_id: string
    amount: Decimal | DecimalJsLike | number | string
    opening: Decimal | DecimalJsLike | number | string
    closing: Decimal | DecimalJsLike | number | string
    order_id?: string | null
    type: $Enums.transaction_type
    remarks: $Enums.remarks_enum
    description?: string | null
    date_time?: Date | string
  }

  export type users_transactionsUpdateInput = {
    user_id?: StringFieldUpdateOperationsInput | string
    coin_id?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    opening?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    closing?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_id?: NullableStringFieldUpdateOperationsInput | string | null
    type?: Enumtransaction_typeFieldUpdateOperationsInput | $Enums.transaction_type
    remarks?: Enumremarks_enumFieldUpdateOperationsInput | $Enums.remarks_enum
    description?: NullableStringFieldUpdateOperationsInput | string | null
    date_time?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type users_transactionsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: StringFieldUpdateOperationsInput | string
    coin_id?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    opening?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    closing?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_id?: NullableStringFieldUpdateOperationsInput | string | null
    type?: Enumtransaction_typeFieldUpdateOperationsInput | $Enums.transaction_type
    remarks?: Enumremarks_enumFieldUpdateOperationsInput | $Enums.remarks_enum
    description?: NullableStringFieldUpdateOperationsInput | string | null
    date_time?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type users_transactionsCreateManyInput = {
    id?: number
    user_id: string
    coin_id: string
    amount: Decimal | DecimalJsLike | number | string
    opening: Decimal | DecimalJsLike | number | string
    closing: Decimal | DecimalJsLike | number | string
    order_id?: string | null
    type: $Enums.transaction_type
    remarks: $Enums.remarks_enum
    description?: string | null
    date_time?: Date | string
  }

  export type users_transactionsUpdateManyMutationInput = {
    user_id?: StringFieldUpdateOperationsInput | string
    coin_id?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    opening?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    closing?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_id?: NullableStringFieldUpdateOperationsInput | string | null
    type?: Enumtransaction_typeFieldUpdateOperationsInput | $Enums.transaction_type
    remarks?: Enumremarks_enumFieldUpdateOperationsInput | $Enums.remarks_enum
    description?: NullableStringFieldUpdateOperationsInput | string | null
    date_time?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type users_transactionsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: StringFieldUpdateOperationsInput | string
    coin_id?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    opening?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    closing?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    order_id?: NullableStringFieldUpdateOperationsInput | string | null
    type?: Enumtransaction_typeFieldUpdateOperationsInput | $Enums.transaction_type
    remarks?: Enumremarks_enumFieldUpdateOperationsInput | $Enums.remarks_enum
    description?: NullableStringFieldUpdateOperationsInput | string | null
    date_time?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type withdrawl_historyCreateInput = {
    date: Date | string
    user_id: string
    coin_id: string
    chain_id: number
    memo: string
    address: string
    destination_tag: string
    amount: Decimal | DecimalJsLike | number | string
    fiat_amount: Decimal | DecimalJsLike | number | string
    fees: Decimal | DecimalJsLike | number | string
    final_amount: Decimal | DecimalJsLike | number | string
    transaction_id?: string | null
    status?: $Enums.deposit_status | null
    created_at?: Date | string
  }

  export type withdrawl_historyUncheckedCreateInput = {
    id?: number
    date: Date | string
    user_id: string
    coin_id: string
    chain_id: number
    memo: string
    address: string
    destination_tag: string
    amount: Decimal | DecimalJsLike | number | string
    fiat_amount: Decimal | DecimalJsLike | number | string
    fees: Decimal | DecimalJsLike | number | string
    final_amount: Decimal | DecimalJsLike | number | string
    transaction_id?: string | null
    status?: $Enums.deposit_status | null
    created_at?: Date | string
  }

  export type withdrawl_historyUpdateInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    user_id?: StringFieldUpdateOperationsInput | string
    coin_id?: StringFieldUpdateOperationsInput | string
    chain_id?: IntFieldUpdateOperationsInput | number
    memo?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    destination_tag?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    fiat_amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    final_amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    transaction_id?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumdeposit_statusFieldUpdateOperationsInput | $Enums.deposit_status | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type withdrawl_historyUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    user_id?: StringFieldUpdateOperationsInput | string
    coin_id?: StringFieldUpdateOperationsInput | string
    chain_id?: IntFieldUpdateOperationsInput | number
    memo?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    destination_tag?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    fiat_amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    final_amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    transaction_id?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumdeposit_statusFieldUpdateOperationsInput | $Enums.deposit_status | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type withdrawl_historyCreateManyInput = {
    id?: number
    date: Date | string
    user_id: string
    coin_id: string
    chain_id: number
    memo: string
    address: string
    destination_tag: string
    amount: Decimal | DecimalJsLike | number | string
    fiat_amount: Decimal | DecimalJsLike | number | string
    fees: Decimal | DecimalJsLike | number | string
    final_amount: Decimal | DecimalJsLike | number | string
    transaction_id?: string | null
    status?: $Enums.deposit_status | null
    created_at?: Date | string
  }

  export type withdrawl_historyUpdateManyMutationInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    user_id?: StringFieldUpdateOperationsInput | string
    coin_id?: StringFieldUpdateOperationsInput | string
    chain_id?: IntFieldUpdateOperationsInput | number
    memo?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    destination_tag?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    fiat_amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    final_amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    transaction_id?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumdeposit_statusFieldUpdateOperationsInput | $Enums.deposit_status | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type withdrawl_historyUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    user_id?: StringFieldUpdateOperationsInput | string
    coin_id?: StringFieldUpdateOperationsInput | string
    chain_id?: IntFieldUpdateOperationsInput | number
    memo?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    destination_tag?: StringFieldUpdateOperationsInput | string
    amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    fiat_amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    fees?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    final_amount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    transaction_id?: NullableStringFieldUpdateOperationsInput | string | null
    status?: NullableEnumdeposit_statusFieldUpdateOperationsInput | $Enums.deposit_status | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type activity_logsCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    ip_address?: SortOrder
    activity_type?: SortOrder
    device_type?: SortOrder
    device_info?: SortOrder
    location?: SortOrder
    timestamp?: SortOrder
  }

  export type activity_logsAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type activity_logsMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    ip_address?: SortOrder
    activity_type?: SortOrder
    device_type?: SortOrder
    device_info?: SortOrder
    location?: SortOrder
    timestamp?: SortOrder
  }

  export type activity_logsMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    ip_address?: SortOrder
    activity_type?: SortOrder
    device_type?: SortOrder
    device_info?: SortOrder
    location?: SortOrder
    timestamp?: SortOrder
  }

  export type activity_logsSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type balancesUser_idCurrency_idCompoundUniqueInput = {
    user_id: string
    currency_id: string
  }

  export type balancesCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    currency_id?: SortOrder
    main_balance?: SortOrder
    locked_balance?: SortOrder
    current_balance?: SortOrder
    updated_at?: SortOrder
    created_at?: SortOrder
  }

  export type balancesAvgOrderByAggregateInput = {
    id?: SortOrder
    main_balance?: SortOrder
    locked_balance?: SortOrder
    current_balance?: SortOrder
  }

  export type balancesMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    currency_id?: SortOrder
    main_balance?: SortOrder
    locked_balance?: SortOrder
    current_balance?: SortOrder
    updated_at?: SortOrder
    created_at?: SortOrder
  }

  export type balancesMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    currency_id?: SortOrder
    main_balance?: SortOrder
    locked_balance?: SortOrder
    current_balance?: SortOrder
    updated_at?: SortOrder
    created_at?: SortOrder
  }

  export type balancesSumOrderByAggregateInput = {
    id?: SortOrder
    main_balance?: SortOrder
    locked_balance?: SortOrder
    current_balance?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type buy_sell_order_responseCountOrderByAggregateInput = {
    id?: SortOrder
    order_id?: SortOrder
    api_order_id?: SortOrder
    response?: SortOrder
  }

  export type buy_sell_order_responseAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type buy_sell_order_responseMaxOrderByAggregateInput = {
    id?: SortOrder
    order_id?: SortOrder
    api_order_id?: SortOrder
    response?: SortOrder
  }

  export type buy_sell_order_responseMinOrderByAggregateInput = {
    id?: SortOrder
    order_id?: SortOrder
    api_order_id?: SortOrder
    response?: SortOrder
  }

  export type buy_sell_order_responseSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type Enumorder_sideFilter<$PrismaModel = never> = {
    equals?: $Enums.order_side | Enumorder_sideFieldRefInput<$PrismaModel>
    in?: $Enums.order_side[] | ListEnumorder_sideFieldRefInput<$PrismaModel>
    notIn?: $Enums.order_side[] | ListEnumorder_sideFieldRefInput<$PrismaModel>
    not?: NestedEnumorder_sideFilter<$PrismaModel> | $Enums.order_side
  }

  export type Enumorder_type_enumFilter<$PrismaModel = never> = {
    equals?: $Enums.order_type_enum | Enumorder_type_enumFieldRefInput<$PrismaModel>
    in?: $Enums.order_type_enum[] | ListEnumorder_type_enumFieldRefInput<$PrismaModel>
    notIn?: $Enums.order_type_enum[] | ListEnumorder_type_enumFieldRefInput<$PrismaModel>
    not?: NestedEnumorder_type_enumFilter<$PrismaModel> | $Enums.order_type_enum
  }

  export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type BigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type buy_sell_pro_in_orderCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    pair_id?: SortOrder
    type?: SortOrder
    base_quantity?: SortOrder
    quote_quantity?: SortOrder
    executed_base_quantity?: SortOrder
    executed_quote_quantity?: SortOrder
    order_price?: SortOrder
    executed_base_after_fees?: SortOrder
    executed_quote_after_fees?: SortOrder
    order_id?: SortOrder
    api_order_id?: SortOrder
    order_type?: SortOrder
    status?: SortOrder
    trade_id?: SortOrder
    api_id?: SortOrder
    date_time?: SortOrder
    buy_sell_fees?: SortOrder
    stop_limit_price?: SortOrder
    api?: SortOrder
    device?: SortOrder
  }

  export type buy_sell_pro_in_orderAvgOrderByAggregateInput = {
    id?: SortOrder
    base_quantity?: SortOrder
    quote_quantity?: SortOrder
    executed_base_quantity?: SortOrder
    executed_quote_quantity?: SortOrder
    order_price?: SortOrder
    executed_base_after_fees?: SortOrder
    executed_quote_after_fees?: SortOrder
    trade_id?: SortOrder
    api_id?: SortOrder
    date_time?: SortOrder
    buy_sell_fees?: SortOrder
    stop_limit_price?: SortOrder
  }

  export type buy_sell_pro_in_orderMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    pair_id?: SortOrder
    type?: SortOrder
    base_quantity?: SortOrder
    quote_quantity?: SortOrder
    executed_base_quantity?: SortOrder
    executed_quote_quantity?: SortOrder
    order_price?: SortOrder
    executed_base_after_fees?: SortOrder
    executed_quote_after_fees?: SortOrder
    order_id?: SortOrder
    api_order_id?: SortOrder
    order_type?: SortOrder
    status?: SortOrder
    trade_id?: SortOrder
    api_id?: SortOrder
    date_time?: SortOrder
    buy_sell_fees?: SortOrder
    stop_limit_price?: SortOrder
    api?: SortOrder
    device?: SortOrder
  }

  export type buy_sell_pro_in_orderMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    pair_id?: SortOrder
    type?: SortOrder
    base_quantity?: SortOrder
    quote_quantity?: SortOrder
    executed_base_quantity?: SortOrder
    executed_quote_quantity?: SortOrder
    order_price?: SortOrder
    executed_base_after_fees?: SortOrder
    executed_quote_after_fees?: SortOrder
    order_id?: SortOrder
    api_order_id?: SortOrder
    order_type?: SortOrder
    status?: SortOrder
    trade_id?: SortOrder
    api_id?: SortOrder
    date_time?: SortOrder
    buy_sell_fees?: SortOrder
    stop_limit_price?: SortOrder
    api?: SortOrder
    device?: SortOrder
  }

  export type buy_sell_pro_in_orderSumOrderByAggregateInput = {
    id?: SortOrder
    base_quantity?: SortOrder
    quote_quantity?: SortOrder
    executed_base_quantity?: SortOrder
    executed_quote_quantity?: SortOrder
    order_price?: SortOrder
    executed_base_after_fees?: SortOrder
    executed_quote_after_fees?: SortOrder
    trade_id?: SortOrder
    api_id?: SortOrder
    date_time?: SortOrder
    buy_sell_fees?: SortOrder
    stop_limit_price?: SortOrder
  }

  export type Enumorder_sideWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.order_side | Enumorder_sideFieldRefInput<$PrismaModel>
    in?: $Enums.order_side[] | ListEnumorder_sideFieldRefInput<$PrismaModel>
    notIn?: $Enums.order_side[] | ListEnumorder_sideFieldRefInput<$PrismaModel>
    not?: NestedEnumorder_sideWithAggregatesFilter<$PrismaModel> | $Enums.order_side
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumorder_sideFilter<$PrismaModel>
    _max?: NestedEnumorder_sideFilter<$PrismaModel>
  }

  export type Enumorder_type_enumWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.order_type_enum | Enumorder_type_enumFieldRefInput<$PrismaModel>
    in?: $Enums.order_type_enum[] | ListEnumorder_type_enumFieldRefInput<$PrismaModel>
    notIn?: $Enums.order_type_enum[] | ListEnumorder_type_enumFieldRefInput<$PrismaModel>
    not?: NestedEnumorder_type_enumWithAggregatesFilter<$PrismaModel> | $Enums.order_type_enum
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumorder_type_enumFilter<$PrismaModel>
    _max?: NestedEnumorder_type_enumFilter<$PrismaModel>
  }

  export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type BigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type buy_sell_pro_limit_openCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    pair_id?: SortOrder
    type?: SortOrder
    base_quantity?: SortOrder
    quote_quantity?: SortOrder
    order_price?: SortOrder
    executed_base_quantity?: SortOrder
    executed_quote_quantity?: SortOrder
    stop_limit_price?: SortOrder
    oco_stop_limit_price?: SortOrder
    final_amount?: SortOrder
    order_id?: SortOrder
    api_order_id?: SortOrder
    order_type?: SortOrder
    buy_sell_fees?: SortOrder
    fee_currency?: SortOrder
    status?: SortOrder
    api_id?: SortOrder
    response?: SortOrder
    trade_id?: SortOrder
    account_id?: SortOrder
    date_time?: SortOrder
    cancelled_date_time?: SortOrder
    response_time?: SortOrder
    profit?: SortOrder
    api?: SortOrder
    device?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type buy_sell_pro_limit_openAvgOrderByAggregateInput = {
    id?: SortOrder
    pair_id?: SortOrder
    base_quantity?: SortOrder
    quote_quantity?: SortOrder
    order_price?: SortOrder
    executed_base_quantity?: SortOrder
    executed_quote_quantity?: SortOrder
    stop_limit_price?: SortOrder
    oco_stop_limit_price?: SortOrder
    final_amount?: SortOrder
    buy_sell_fees?: SortOrder
    trade_id?: SortOrder
    date_time?: SortOrder
    cancelled_date_time?: SortOrder
    profit?: SortOrder
    api?: SortOrder
  }

  export type buy_sell_pro_limit_openMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    pair_id?: SortOrder
    type?: SortOrder
    base_quantity?: SortOrder
    quote_quantity?: SortOrder
    order_price?: SortOrder
    executed_base_quantity?: SortOrder
    executed_quote_quantity?: SortOrder
    stop_limit_price?: SortOrder
    oco_stop_limit_price?: SortOrder
    final_amount?: SortOrder
    order_id?: SortOrder
    api_order_id?: SortOrder
    order_type?: SortOrder
    buy_sell_fees?: SortOrder
    fee_currency?: SortOrder
    status?: SortOrder
    api_id?: SortOrder
    response?: SortOrder
    trade_id?: SortOrder
    account_id?: SortOrder
    date_time?: SortOrder
    cancelled_date_time?: SortOrder
    response_time?: SortOrder
    profit?: SortOrder
    api?: SortOrder
    device?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type buy_sell_pro_limit_openMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    pair_id?: SortOrder
    type?: SortOrder
    base_quantity?: SortOrder
    quote_quantity?: SortOrder
    order_price?: SortOrder
    executed_base_quantity?: SortOrder
    executed_quote_quantity?: SortOrder
    stop_limit_price?: SortOrder
    oco_stop_limit_price?: SortOrder
    final_amount?: SortOrder
    order_id?: SortOrder
    api_order_id?: SortOrder
    order_type?: SortOrder
    buy_sell_fees?: SortOrder
    fee_currency?: SortOrder
    status?: SortOrder
    api_id?: SortOrder
    response?: SortOrder
    trade_id?: SortOrder
    account_id?: SortOrder
    date_time?: SortOrder
    cancelled_date_time?: SortOrder
    response_time?: SortOrder
    profit?: SortOrder
    api?: SortOrder
    device?: SortOrder
    created_at?: SortOrder
    updated_at?: SortOrder
  }

  export type buy_sell_pro_limit_openSumOrderByAggregateInput = {
    id?: SortOrder
    pair_id?: SortOrder
    base_quantity?: SortOrder
    quote_quantity?: SortOrder
    order_price?: SortOrder
    executed_base_quantity?: SortOrder
    executed_quote_quantity?: SortOrder
    stop_limit_price?: SortOrder
    oco_stop_limit_price?: SortOrder
    final_amount?: SortOrder
    buy_sell_fees?: SortOrder
    trade_id?: SortOrder
    date_time?: SortOrder
    cancelled_date_time?: SortOrder
    profit?: SortOrder
    api?: SortOrder
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type Enumdeposit_statusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.deposit_status | Enumdeposit_statusFieldRefInput<$PrismaModel> | null
    in?: $Enums.deposit_status[] | ListEnumdeposit_statusFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.deposit_status[] | ListEnumdeposit_statusFieldRefInput<$PrismaModel> | null
    not?: NestedEnumdeposit_statusNullableFilter<$PrismaModel> | $Enums.deposit_status | null
  }

  export type deposit_historyCountOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    user_id?: SortOrder
    coin_id?: SortOrder
    chain_id?: SortOrder
    memo?: SortOrder
    address?: SortOrder
    amount?: SortOrder
    final_amount?: SortOrder
    transaction_id?: SortOrder
    status?: SortOrder
  }

  export type deposit_historyAvgOrderByAggregateInput = {
    id?: SortOrder
    chain_id?: SortOrder
    amount?: SortOrder
    final_amount?: SortOrder
  }

  export type deposit_historyMaxOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    user_id?: SortOrder
    coin_id?: SortOrder
    chain_id?: SortOrder
    memo?: SortOrder
    address?: SortOrder
    amount?: SortOrder
    final_amount?: SortOrder
    transaction_id?: SortOrder
    status?: SortOrder
  }

  export type deposit_historyMinOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    user_id?: SortOrder
    coin_id?: SortOrder
    chain_id?: SortOrder
    memo?: SortOrder
    address?: SortOrder
    amount?: SortOrder
    final_amount?: SortOrder
    transaction_id?: SortOrder
    status?: SortOrder
  }

  export type deposit_historySumOrderByAggregateInput = {
    id?: SortOrder
    chain_id?: SortOrder
    amount?: SortOrder
    final_amount?: SortOrder
  }

  export type Enumdeposit_statusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.deposit_status | Enumdeposit_statusFieldRefInput<$PrismaModel> | null
    in?: $Enums.deposit_status[] | ListEnumdeposit_statusFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.deposit_status[] | ListEnumdeposit_statusFieldRefInput<$PrismaModel> | null
    not?: NestedEnumdeposit_statusNullableWithAggregatesFilter<$PrismaModel> | $Enums.deposit_status | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumdeposit_statusNullableFilter<$PrismaModel>
    _max?: NestedEnumdeposit_statusNullableFilter<$PrismaModel>
  }

  export type trade_feeCountOrderByAggregateInput = {
    id?: SortOrder
    order_id?: SortOrder
    user_id?: SortOrder
    pair_id?: SortOrder
    currency_id?: SortOrder
    amount?: SortOrder
    fee?: SortOrder
    created_at?: SortOrder
  }

  export type trade_feeAvgOrderByAggregateInput = {
    id?: SortOrder
    pair_id?: SortOrder
    amount?: SortOrder
    fee?: SortOrder
  }

  export type trade_feeMaxOrderByAggregateInput = {
    id?: SortOrder
    order_id?: SortOrder
    user_id?: SortOrder
    pair_id?: SortOrder
    currency_id?: SortOrder
    amount?: SortOrder
    fee?: SortOrder
    created_at?: SortOrder
  }

  export type trade_feeMinOrderByAggregateInput = {
    id?: SortOrder
    order_id?: SortOrder
    user_id?: SortOrder
    pair_id?: SortOrder
    currency_id?: SortOrder
    amount?: SortOrder
    fee?: SortOrder
    created_at?: SortOrder
  }

  export type trade_feeSumOrderByAggregateInput = {
    id?: SortOrder
    pair_id?: SortOrder
    amount?: SortOrder
    fee?: SortOrder
  }

  export type Enumevm_enumFilter<$PrismaModel = never> = {
    equals?: $Enums.evm_enum | Enumevm_enumFieldRefInput<$PrismaModel>
    in?: $Enums.evm_enum[] | ListEnumevm_enumFieldRefInput<$PrismaModel>
    notIn?: $Enums.evm_enum[] | ListEnumevm_enumFieldRefInput<$PrismaModel>
    not?: NestedEnumevm_enumFilter<$PrismaModel> | $Enums.evm_enum
  }

  export type user_walletUser_idChain_idCompoundUniqueInput = {
    user_id: string
    chain_id: number
  }

  export type user_walletCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    chain_id?: SortOrder
    evm_compatible?: SortOrder
    memo?: SortOrder
    address?: SortOrder
  }

  export type user_walletAvgOrderByAggregateInput = {
    id?: SortOrder
    chain_id?: SortOrder
  }

  export type user_walletMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    chain_id?: SortOrder
    evm_compatible?: SortOrder
    memo?: SortOrder
    address?: SortOrder
  }

  export type user_walletMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    chain_id?: SortOrder
    evm_compatible?: SortOrder
    memo?: SortOrder
    address?: SortOrder
  }

  export type user_walletSumOrderByAggregateInput = {
    id?: SortOrder
    chain_id?: SortOrder
  }

  export type Enumevm_enumWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.evm_enum | Enumevm_enumFieldRefInput<$PrismaModel>
    in?: $Enums.evm_enum[] | ListEnumevm_enumFieldRefInput<$PrismaModel>
    notIn?: $Enums.evm_enum[] | ListEnumevm_enumFieldRefInput<$PrismaModel>
    not?: NestedEnumevm_enumWithAggregatesFilter<$PrismaModel> | $Enums.evm_enum
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumevm_enumFilter<$PrismaModel>
    _max?: NestedEnumevm_enumFilter<$PrismaModel>
  }

  export type Enumtransaction_typeFilter<$PrismaModel = never> = {
    equals?: $Enums.transaction_type | Enumtransaction_typeFieldRefInput<$PrismaModel>
    in?: $Enums.transaction_type[] | ListEnumtransaction_typeFieldRefInput<$PrismaModel>
    notIn?: $Enums.transaction_type[] | ListEnumtransaction_typeFieldRefInput<$PrismaModel>
    not?: NestedEnumtransaction_typeFilter<$PrismaModel> | $Enums.transaction_type
  }

  export type Enumremarks_enumFilter<$PrismaModel = never> = {
    equals?: $Enums.remarks_enum | Enumremarks_enumFieldRefInput<$PrismaModel>
    in?: $Enums.remarks_enum[] | ListEnumremarks_enumFieldRefInput<$PrismaModel>
    notIn?: $Enums.remarks_enum[] | ListEnumremarks_enumFieldRefInput<$PrismaModel>
    not?: NestedEnumremarks_enumFilter<$PrismaModel> | $Enums.remarks_enum
  }

  export type users_transactionsCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    coin_id?: SortOrder
    amount?: SortOrder
    opening?: SortOrder
    closing?: SortOrder
    order_id?: SortOrder
    type?: SortOrder
    remarks?: SortOrder
    description?: SortOrder
    date_time?: SortOrder
  }

  export type users_transactionsAvgOrderByAggregateInput = {
    id?: SortOrder
    amount?: SortOrder
    opening?: SortOrder
    closing?: SortOrder
  }

  export type users_transactionsMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    coin_id?: SortOrder
    amount?: SortOrder
    opening?: SortOrder
    closing?: SortOrder
    order_id?: SortOrder
    type?: SortOrder
    remarks?: SortOrder
    description?: SortOrder
    date_time?: SortOrder
  }

  export type users_transactionsMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    coin_id?: SortOrder
    amount?: SortOrder
    opening?: SortOrder
    closing?: SortOrder
    order_id?: SortOrder
    type?: SortOrder
    remarks?: SortOrder
    description?: SortOrder
    date_time?: SortOrder
  }

  export type users_transactionsSumOrderByAggregateInput = {
    id?: SortOrder
    amount?: SortOrder
    opening?: SortOrder
    closing?: SortOrder
  }

  export type Enumtransaction_typeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.transaction_type | Enumtransaction_typeFieldRefInput<$PrismaModel>
    in?: $Enums.transaction_type[] | ListEnumtransaction_typeFieldRefInput<$PrismaModel>
    notIn?: $Enums.transaction_type[] | ListEnumtransaction_typeFieldRefInput<$PrismaModel>
    not?: NestedEnumtransaction_typeWithAggregatesFilter<$PrismaModel> | $Enums.transaction_type
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumtransaction_typeFilter<$PrismaModel>
    _max?: NestedEnumtransaction_typeFilter<$PrismaModel>
  }

  export type Enumremarks_enumWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.remarks_enum | Enumremarks_enumFieldRefInput<$PrismaModel>
    in?: $Enums.remarks_enum[] | ListEnumremarks_enumFieldRefInput<$PrismaModel>
    notIn?: $Enums.remarks_enum[] | ListEnumremarks_enumFieldRefInput<$PrismaModel>
    not?: NestedEnumremarks_enumWithAggregatesFilter<$PrismaModel> | $Enums.remarks_enum
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumremarks_enumFilter<$PrismaModel>
    _max?: NestedEnumremarks_enumFilter<$PrismaModel>
  }

  export type withdrawl_historyCoin_idChain_idDateUser_idCompoundUniqueInput = {
    coin_id: string
    chain_id: number
    date: Date | string
    user_id: string
  }

  export type withdrawl_historyCountOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    user_id?: SortOrder
    coin_id?: SortOrder
    chain_id?: SortOrder
    memo?: SortOrder
    address?: SortOrder
    destination_tag?: SortOrder
    amount?: SortOrder
    fiat_amount?: SortOrder
    fees?: SortOrder
    final_amount?: SortOrder
    transaction_id?: SortOrder
    status?: SortOrder
    created_at?: SortOrder
  }

  export type withdrawl_historyAvgOrderByAggregateInput = {
    id?: SortOrder
    chain_id?: SortOrder
    amount?: SortOrder
    fiat_amount?: SortOrder
    fees?: SortOrder
    final_amount?: SortOrder
  }

  export type withdrawl_historyMaxOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    user_id?: SortOrder
    coin_id?: SortOrder
    chain_id?: SortOrder
    memo?: SortOrder
    address?: SortOrder
    destination_tag?: SortOrder
    amount?: SortOrder
    fiat_amount?: SortOrder
    fees?: SortOrder
    final_amount?: SortOrder
    transaction_id?: SortOrder
    status?: SortOrder
    created_at?: SortOrder
  }

  export type withdrawl_historyMinOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    user_id?: SortOrder
    coin_id?: SortOrder
    chain_id?: SortOrder
    memo?: SortOrder
    address?: SortOrder
    destination_tag?: SortOrder
    amount?: SortOrder
    fiat_amount?: SortOrder
    fees?: SortOrder
    final_amount?: SortOrder
    transaction_id?: SortOrder
    status?: SortOrder
    created_at?: SortOrder
  }

  export type withdrawl_historySumOrderByAggregateInput = {
    id?: SortOrder
    chain_id?: SortOrder
    amount?: SortOrder
    fiat_amount?: SortOrder
    fees?: SortOrder
    final_amount?: SortOrder
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type Enumorder_sideFieldUpdateOperationsInput = {
    set?: $Enums.order_side
  }

  export type Enumorder_type_enumFieldUpdateOperationsInput = {
    set?: $Enums.order_type_enum
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type NullableBigIntFieldUpdateOperationsInput = {
    set?: bigint | number | null
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type NullableEnumdeposit_statusFieldUpdateOperationsInput = {
    set?: $Enums.deposit_status | null
  }

  export type Enumevm_enumFieldUpdateOperationsInput = {
    set?: $Enums.evm_enum
  }

  export type Enumtransaction_typeFieldUpdateOperationsInput = {
    set?: $Enums.transaction_type
  }

  export type Enumremarks_enumFieldUpdateOperationsInput = {
    set?: $Enums.remarks_enum
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumorder_sideFilter<$PrismaModel = never> = {
    equals?: $Enums.order_side | Enumorder_sideFieldRefInput<$PrismaModel>
    in?: $Enums.order_side[] | ListEnumorder_sideFieldRefInput<$PrismaModel>
    notIn?: $Enums.order_side[] | ListEnumorder_sideFieldRefInput<$PrismaModel>
    not?: NestedEnumorder_sideFilter<$PrismaModel> | $Enums.order_side
  }

  export type NestedEnumorder_type_enumFilter<$PrismaModel = never> = {
    equals?: $Enums.order_type_enum | Enumorder_type_enumFieldRefInput<$PrismaModel>
    in?: $Enums.order_type_enum[] | ListEnumorder_type_enumFieldRefInput<$PrismaModel>
    notIn?: $Enums.order_type_enum[] | ListEnumorder_type_enumFieldRefInput<$PrismaModel>
    not?: NestedEnumorder_type_enumFilter<$PrismaModel> | $Enums.order_type_enum
  }

  export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type NestedBigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type NestedEnumorder_sideWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.order_side | Enumorder_sideFieldRefInput<$PrismaModel>
    in?: $Enums.order_side[] | ListEnumorder_sideFieldRefInput<$PrismaModel>
    notIn?: $Enums.order_side[] | ListEnumorder_sideFieldRefInput<$PrismaModel>
    not?: NestedEnumorder_sideWithAggregatesFilter<$PrismaModel> | $Enums.order_side
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumorder_sideFilter<$PrismaModel>
    _max?: NestedEnumorder_sideFilter<$PrismaModel>
  }

  export type NestedEnumorder_type_enumWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.order_type_enum | Enumorder_type_enumFieldRefInput<$PrismaModel>
    in?: $Enums.order_type_enum[] | ListEnumorder_type_enumFieldRefInput<$PrismaModel>
    notIn?: $Enums.order_type_enum[] | ListEnumorder_type_enumFieldRefInput<$PrismaModel>
    not?: NestedEnumorder_type_enumWithAggregatesFilter<$PrismaModel> | $Enums.order_type_enum
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumorder_type_enumFilter<$PrismaModel>
    _max?: NestedEnumorder_type_enumFilter<$PrismaModel>
  }

  export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type NestedBigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedEnumdeposit_statusNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.deposit_status | Enumdeposit_statusFieldRefInput<$PrismaModel> | null
    in?: $Enums.deposit_status[] | ListEnumdeposit_statusFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.deposit_status[] | ListEnumdeposit_statusFieldRefInput<$PrismaModel> | null
    not?: NestedEnumdeposit_statusNullableFilter<$PrismaModel> | $Enums.deposit_status | null
  }

  export type NestedEnumdeposit_statusNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.deposit_status | Enumdeposit_statusFieldRefInput<$PrismaModel> | null
    in?: $Enums.deposit_status[] | ListEnumdeposit_statusFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.deposit_status[] | ListEnumdeposit_statusFieldRefInput<$PrismaModel> | null
    not?: NestedEnumdeposit_statusNullableWithAggregatesFilter<$PrismaModel> | $Enums.deposit_status | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumdeposit_statusNullableFilter<$PrismaModel>
    _max?: NestedEnumdeposit_statusNullableFilter<$PrismaModel>
  }

  export type NestedEnumevm_enumFilter<$PrismaModel = never> = {
    equals?: $Enums.evm_enum | Enumevm_enumFieldRefInput<$PrismaModel>
    in?: $Enums.evm_enum[] | ListEnumevm_enumFieldRefInput<$PrismaModel>
    notIn?: $Enums.evm_enum[] | ListEnumevm_enumFieldRefInput<$PrismaModel>
    not?: NestedEnumevm_enumFilter<$PrismaModel> | $Enums.evm_enum
  }

  export type NestedEnumevm_enumWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.evm_enum | Enumevm_enumFieldRefInput<$PrismaModel>
    in?: $Enums.evm_enum[] | ListEnumevm_enumFieldRefInput<$PrismaModel>
    notIn?: $Enums.evm_enum[] | ListEnumevm_enumFieldRefInput<$PrismaModel>
    not?: NestedEnumevm_enumWithAggregatesFilter<$PrismaModel> | $Enums.evm_enum
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumevm_enumFilter<$PrismaModel>
    _max?: NestedEnumevm_enumFilter<$PrismaModel>
  }

  export type NestedEnumtransaction_typeFilter<$PrismaModel = never> = {
    equals?: $Enums.transaction_type | Enumtransaction_typeFieldRefInput<$PrismaModel>
    in?: $Enums.transaction_type[] | ListEnumtransaction_typeFieldRefInput<$PrismaModel>
    notIn?: $Enums.transaction_type[] | ListEnumtransaction_typeFieldRefInput<$PrismaModel>
    not?: NestedEnumtransaction_typeFilter<$PrismaModel> | $Enums.transaction_type
  }

  export type NestedEnumremarks_enumFilter<$PrismaModel = never> = {
    equals?: $Enums.remarks_enum | Enumremarks_enumFieldRefInput<$PrismaModel>
    in?: $Enums.remarks_enum[] | ListEnumremarks_enumFieldRefInput<$PrismaModel>
    notIn?: $Enums.remarks_enum[] | ListEnumremarks_enumFieldRefInput<$PrismaModel>
    not?: NestedEnumremarks_enumFilter<$PrismaModel> | $Enums.remarks_enum
  }

  export type NestedEnumtransaction_typeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.transaction_type | Enumtransaction_typeFieldRefInput<$PrismaModel>
    in?: $Enums.transaction_type[] | ListEnumtransaction_typeFieldRefInput<$PrismaModel>
    notIn?: $Enums.transaction_type[] | ListEnumtransaction_typeFieldRefInput<$PrismaModel>
    not?: NestedEnumtransaction_typeWithAggregatesFilter<$PrismaModel> | $Enums.transaction_type
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumtransaction_typeFilter<$PrismaModel>
    _max?: NestedEnumtransaction_typeFilter<$PrismaModel>
  }

  export type NestedEnumremarks_enumWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.remarks_enum | Enumremarks_enumFieldRefInput<$PrismaModel>
    in?: $Enums.remarks_enum[] | ListEnumremarks_enumFieldRefInput<$PrismaModel>
    notIn?: $Enums.remarks_enum[] | ListEnumremarks_enumFieldRefInput<$PrismaModel>
    not?: NestedEnumremarks_enumWithAggregatesFilter<$PrismaModel> | $Enums.remarks_enum
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumremarks_enumFilter<$PrismaModel>
    _max?: NestedEnumremarks_enumFilter<$PrismaModel>
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}