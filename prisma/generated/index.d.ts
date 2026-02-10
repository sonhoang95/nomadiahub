
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Analysis
 * 
 */
export type Analysis = $Result.DefaultSelection<Prisma.$AnalysisPayload>
/**
 * Model DesignProject
 * 
 */
export type DesignProject = $Result.DefaultSelection<Prisma.$DesignProjectPayload>
/**
 * Model DesignRoom
 * 
 */
export type DesignRoom = $Result.DefaultSelection<Prisma.$DesignRoomPayload>
/**
 * Model RoomProduct
 * 
 */
export type RoomProduct = $Result.DefaultSelection<Prisma.$RoomProductPayload>
/**
 * Model ShoppingCartItem
 * 
 */
export type ShoppingCartItem = $Result.DefaultSelection<Prisma.$ShoppingCartItemPayload>
/**
 * Model FinishSchedule
 * 
 */
export type FinishSchedule = $Result.DefaultSelection<Prisma.$FinishSchedulePayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Analyses
 * const analyses = await prisma.analysis.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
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
   * // Fetch zero or more Analyses
   * const analyses = await prisma.analysis.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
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
   * Read more in our [docs](https://pris.ly/d/raw-queries).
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
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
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
   * Read more in our [docs](https://pris.ly/d/raw-queries).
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
   * `prisma.analysis`: Exposes CRUD operations for the **Analysis** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Analyses
    * const analyses = await prisma.analysis.findMany()
    * ```
    */
  get analysis(): Prisma.AnalysisDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.designProject`: Exposes CRUD operations for the **DesignProject** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DesignProjects
    * const designProjects = await prisma.designProject.findMany()
    * ```
    */
  get designProject(): Prisma.DesignProjectDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.designRoom`: Exposes CRUD operations for the **DesignRoom** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DesignRooms
    * const designRooms = await prisma.designRoom.findMany()
    * ```
    */
  get designRoom(): Prisma.DesignRoomDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.roomProduct`: Exposes CRUD operations for the **RoomProduct** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RoomProducts
    * const roomProducts = await prisma.roomProduct.findMany()
    * ```
    */
  get roomProduct(): Prisma.RoomProductDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.shoppingCartItem`: Exposes CRUD operations for the **ShoppingCartItem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ShoppingCartItems
    * const shoppingCartItems = await prisma.shoppingCartItem.findMany()
    * ```
    */
  get shoppingCartItem(): Prisma.ShoppingCartItemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.finishSchedule`: Exposes CRUD operations for the **FinishSchedule** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FinishSchedules
    * const finishSchedules = await prisma.finishSchedule.findMany()
    * ```
    */
  get finishSchedule(): Prisma.FinishScheduleDelegate<ExtArgs, ClientOptions>;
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
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.3.0
   * Query Engine version: 9d6ad21cbbceab97458517b147a6a09ff43aa735
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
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
    Analysis: 'Analysis',
    DesignProject: 'DesignProject',
    DesignRoom: 'DesignRoom',
    RoomProduct: 'RoomProduct',
    ShoppingCartItem: 'ShoppingCartItem',
    FinishSchedule: 'FinishSchedule'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "analysis" | "designProject" | "designRoom" | "roomProduct" | "shoppingCartItem" | "finishSchedule"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Analysis: {
        payload: Prisma.$AnalysisPayload<ExtArgs>
        fields: Prisma.AnalysisFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AnalysisFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AnalysisFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisPayload>
          }
          findFirst: {
            args: Prisma.AnalysisFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AnalysisFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisPayload>
          }
          findMany: {
            args: Prisma.AnalysisFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisPayload>[]
          }
          create: {
            args: Prisma.AnalysisCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisPayload>
          }
          createMany: {
            args: Prisma.AnalysisCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AnalysisCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisPayload>[]
          }
          delete: {
            args: Prisma.AnalysisDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisPayload>
          }
          update: {
            args: Prisma.AnalysisUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisPayload>
          }
          deleteMany: {
            args: Prisma.AnalysisDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AnalysisUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AnalysisUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisPayload>[]
          }
          upsert: {
            args: Prisma.AnalysisUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnalysisPayload>
          }
          aggregate: {
            args: Prisma.AnalysisAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAnalysis>
          }
          groupBy: {
            args: Prisma.AnalysisGroupByArgs<ExtArgs>
            result: $Utils.Optional<AnalysisGroupByOutputType>[]
          }
          count: {
            args: Prisma.AnalysisCountArgs<ExtArgs>
            result: $Utils.Optional<AnalysisCountAggregateOutputType> | number
          }
        }
      }
      DesignProject: {
        payload: Prisma.$DesignProjectPayload<ExtArgs>
        fields: Prisma.DesignProjectFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DesignProjectFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignProjectPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DesignProjectFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignProjectPayload>
          }
          findFirst: {
            args: Prisma.DesignProjectFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignProjectPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DesignProjectFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignProjectPayload>
          }
          findMany: {
            args: Prisma.DesignProjectFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignProjectPayload>[]
          }
          create: {
            args: Prisma.DesignProjectCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignProjectPayload>
          }
          createMany: {
            args: Prisma.DesignProjectCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DesignProjectCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignProjectPayload>[]
          }
          delete: {
            args: Prisma.DesignProjectDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignProjectPayload>
          }
          update: {
            args: Prisma.DesignProjectUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignProjectPayload>
          }
          deleteMany: {
            args: Prisma.DesignProjectDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DesignProjectUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DesignProjectUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignProjectPayload>[]
          }
          upsert: {
            args: Prisma.DesignProjectUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignProjectPayload>
          }
          aggregate: {
            args: Prisma.DesignProjectAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDesignProject>
          }
          groupBy: {
            args: Prisma.DesignProjectGroupByArgs<ExtArgs>
            result: $Utils.Optional<DesignProjectGroupByOutputType>[]
          }
          count: {
            args: Prisma.DesignProjectCountArgs<ExtArgs>
            result: $Utils.Optional<DesignProjectCountAggregateOutputType> | number
          }
        }
      }
      DesignRoom: {
        payload: Prisma.$DesignRoomPayload<ExtArgs>
        fields: Prisma.DesignRoomFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DesignRoomFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignRoomPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DesignRoomFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignRoomPayload>
          }
          findFirst: {
            args: Prisma.DesignRoomFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignRoomPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DesignRoomFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignRoomPayload>
          }
          findMany: {
            args: Prisma.DesignRoomFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignRoomPayload>[]
          }
          create: {
            args: Prisma.DesignRoomCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignRoomPayload>
          }
          createMany: {
            args: Prisma.DesignRoomCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DesignRoomCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignRoomPayload>[]
          }
          delete: {
            args: Prisma.DesignRoomDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignRoomPayload>
          }
          update: {
            args: Prisma.DesignRoomUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignRoomPayload>
          }
          deleteMany: {
            args: Prisma.DesignRoomDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DesignRoomUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DesignRoomUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignRoomPayload>[]
          }
          upsert: {
            args: Prisma.DesignRoomUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DesignRoomPayload>
          }
          aggregate: {
            args: Prisma.DesignRoomAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDesignRoom>
          }
          groupBy: {
            args: Prisma.DesignRoomGroupByArgs<ExtArgs>
            result: $Utils.Optional<DesignRoomGroupByOutputType>[]
          }
          count: {
            args: Prisma.DesignRoomCountArgs<ExtArgs>
            result: $Utils.Optional<DesignRoomCountAggregateOutputType> | number
          }
        }
      }
      RoomProduct: {
        payload: Prisma.$RoomProductPayload<ExtArgs>
        fields: Prisma.RoomProductFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RoomProductFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomProductPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RoomProductFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomProductPayload>
          }
          findFirst: {
            args: Prisma.RoomProductFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomProductPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RoomProductFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomProductPayload>
          }
          findMany: {
            args: Prisma.RoomProductFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomProductPayload>[]
          }
          create: {
            args: Prisma.RoomProductCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomProductPayload>
          }
          createMany: {
            args: Prisma.RoomProductCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RoomProductCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomProductPayload>[]
          }
          delete: {
            args: Prisma.RoomProductDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomProductPayload>
          }
          update: {
            args: Prisma.RoomProductUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomProductPayload>
          }
          deleteMany: {
            args: Prisma.RoomProductDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RoomProductUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RoomProductUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomProductPayload>[]
          }
          upsert: {
            args: Prisma.RoomProductUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RoomProductPayload>
          }
          aggregate: {
            args: Prisma.RoomProductAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRoomProduct>
          }
          groupBy: {
            args: Prisma.RoomProductGroupByArgs<ExtArgs>
            result: $Utils.Optional<RoomProductGroupByOutputType>[]
          }
          count: {
            args: Prisma.RoomProductCountArgs<ExtArgs>
            result: $Utils.Optional<RoomProductCountAggregateOutputType> | number
          }
        }
      }
      ShoppingCartItem: {
        payload: Prisma.$ShoppingCartItemPayload<ExtArgs>
        fields: Prisma.ShoppingCartItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ShoppingCartItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShoppingCartItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ShoppingCartItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShoppingCartItemPayload>
          }
          findFirst: {
            args: Prisma.ShoppingCartItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShoppingCartItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ShoppingCartItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShoppingCartItemPayload>
          }
          findMany: {
            args: Prisma.ShoppingCartItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShoppingCartItemPayload>[]
          }
          create: {
            args: Prisma.ShoppingCartItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShoppingCartItemPayload>
          }
          createMany: {
            args: Prisma.ShoppingCartItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ShoppingCartItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShoppingCartItemPayload>[]
          }
          delete: {
            args: Prisma.ShoppingCartItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShoppingCartItemPayload>
          }
          update: {
            args: Prisma.ShoppingCartItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShoppingCartItemPayload>
          }
          deleteMany: {
            args: Prisma.ShoppingCartItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ShoppingCartItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ShoppingCartItemUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShoppingCartItemPayload>[]
          }
          upsert: {
            args: Prisma.ShoppingCartItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ShoppingCartItemPayload>
          }
          aggregate: {
            args: Prisma.ShoppingCartItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateShoppingCartItem>
          }
          groupBy: {
            args: Prisma.ShoppingCartItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<ShoppingCartItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.ShoppingCartItemCountArgs<ExtArgs>
            result: $Utils.Optional<ShoppingCartItemCountAggregateOutputType> | number
          }
        }
      }
      FinishSchedule: {
        payload: Prisma.$FinishSchedulePayload<ExtArgs>
        fields: Prisma.FinishScheduleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FinishScheduleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinishSchedulePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FinishScheduleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinishSchedulePayload>
          }
          findFirst: {
            args: Prisma.FinishScheduleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinishSchedulePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FinishScheduleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinishSchedulePayload>
          }
          findMany: {
            args: Prisma.FinishScheduleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinishSchedulePayload>[]
          }
          create: {
            args: Prisma.FinishScheduleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinishSchedulePayload>
          }
          createMany: {
            args: Prisma.FinishScheduleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FinishScheduleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinishSchedulePayload>[]
          }
          delete: {
            args: Prisma.FinishScheduleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinishSchedulePayload>
          }
          update: {
            args: Prisma.FinishScheduleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinishSchedulePayload>
          }
          deleteMany: {
            args: Prisma.FinishScheduleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FinishScheduleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FinishScheduleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinishSchedulePayload>[]
          }
          upsert: {
            args: Prisma.FinishScheduleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FinishSchedulePayload>
          }
          aggregate: {
            args: Prisma.FinishScheduleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFinishSchedule>
          }
          groupBy: {
            args: Prisma.FinishScheduleGroupByArgs<ExtArgs>
            result: $Utils.Optional<FinishScheduleGroupByOutputType>[]
          }
          count: {
            args: Prisma.FinishScheduleCountArgs<ExtArgs>
            result: $Utils.Optional<FinishScheduleCountAggregateOutputType> | number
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
     * Read more in our [docs](https://pris.ly/d/logging).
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
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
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
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    analysis?: AnalysisOmit
    designProject?: DesignProjectOmit
    designRoom?: DesignRoomOmit
    roomProduct?: RoomProductOmit
    shoppingCartItem?: ShoppingCartItemOmit
    finishSchedule?: FinishScheduleOmit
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
   * Count Type AnalysisCountOutputType
   */

  export type AnalysisCountOutputType = {
    designProjects: number
  }

  export type AnalysisCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    designProjects?: boolean | AnalysisCountOutputTypeCountDesignProjectsArgs
  }

  // Custom InputTypes
  /**
   * AnalysisCountOutputType without action
   */
  export type AnalysisCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnalysisCountOutputType
     */
    select?: AnalysisCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AnalysisCountOutputType without action
   */
  export type AnalysisCountOutputTypeCountDesignProjectsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DesignProjectWhereInput
  }


  /**
   * Count Type DesignProjectCountOutputType
   */

  export type DesignProjectCountOutputType = {
    rooms: number
    cartItems: number
  }

  export type DesignProjectCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rooms?: boolean | DesignProjectCountOutputTypeCountRoomsArgs
    cartItems?: boolean | DesignProjectCountOutputTypeCountCartItemsArgs
  }

  // Custom InputTypes
  /**
   * DesignProjectCountOutputType without action
   */
  export type DesignProjectCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignProjectCountOutputType
     */
    select?: DesignProjectCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DesignProjectCountOutputType without action
   */
  export type DesignProjectCountOutputTypeCountRoomsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DesignRoomWhereInput
  }

  /**
   * DesignProjectCountOutputType without action
   */
  export type DesignProjectCountOutputTypeCountCartItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShoppingCartItemWhereInput
  }


  /**
   * Count Type DesignRoomCountOutputType
   */

  export type DesignRoomCountOutputType = {
    products: number
  }

  export type DesignRoomCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    products?: boolean | DesignRoomCountOutputTypeCountProductsArgs
  }

  // Custom InputTypes
  /**
   * DesignRoomCountOutputType without action
   */
  export type DesignRoomCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignRoomCountOutputType
     */
    select?: DesignRoomCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DesignRoomCountOutputType without action
   */
  export type DesignRoomCountOutputTypeCountProductsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RoomProductWhereInput
  }


  /**
   * Count Type RoomProductCountOutputType
   */

  export type RoomProductCountOutputType = {
    cartItems: number
  }

  export type RoomProductCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    cartItems?: boolean | RoomProductCountOutputTypeCountCartItemsArgs
  }

  // Custom InputTypes
  /**
   * RoomProductCountOutputType without action
   */
  export type RoomProductCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomProductCountOutputType
     */
    select?: RoomProductCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RoomProductCountOutputType without action
   */
  export type RoomProductCountOutputTypeCountCartItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShoppingCartItemWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Analysis
   */

  export type AggregateAnalysis = {
    _count: AnalysisCountAggregateOutputType | null
    _min: AnalysisMinAggregateOutputType | null
    _max: AnalysisMaxAggregateOutputType | null
  }

  export type AnalysisMinAggregateOutputType = {
    id: string | null
    address: string | null
    verdict: string | null
    verdictReason: string | null
    shareId: string | null
    createdAt: Date | null
  }

  export type AnalysisMaxAggregateOutputType = {
    id: string | null
    address: string | null
    verdict: string | null
    verdictReason: string | null
    shareId: string | null
    createdAt: Date | null
  }

  export type AnalysisCountAggregateOutputType = {
    id: number
    address: number
    propertyData: number
    yieldCalculations: number
    riskAssessment: number
    calculatorInputs: number
    verdict: number
    verdictReason: number
    shareId: number
    createdAt: number
    _all: number
  }


  export type AnalysisMinAggregateInputType = {
    id?: true
    address?: true
    verdict?: true
    verdictReason?: true
    shareId?: true
    createdAt?: true
  }

  export type AnalysisMaxAggregateInputType = {
    id?: true
    address?: true
    verdict?: true
    verdictReason?: true
    shareId?: true
    createdAt?: true
  }

  export type AnalysisCountAggregateInputType = {
    id?: true
    address?: true
    propertyData?: true
    yieldCalculations?: true
    riskAssessment?: true
    calculatorInputs?: true
    verdict?: true
    verdictReason?: true
    shareId?: true
    createdAt?: true
    _all?: true
  }

  export type AnalysisAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Analysis to aggregate.
     */
    where?: AnalysisWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Analyses to fetch.
     */
    orderBy?: AnalysisOrderByWithRelationInput | AnalysisOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AnalysisWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Analyses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Analyses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Analyses
    **/
    _count?: true | AnalysisCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AnalysisMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AnalysisMaxAggregateInputType
  }

  export type GetAnalysisAggregateType<T extends AnalysisAggregateArgs> = {
        [P in keyof T & keyof AggregateAnalysis]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAnalysis[P]>
      : GetScalarType<T[P], AggregateAnalysis[P]>
  }




  export type AnalysisGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnalysisWhereInput
    orderBy?: AnalysisOrderByWithAggregationInput | AnalysisOrderByWithAggregationInput[]
    by: AnalysisScalarFieldEnum[] | AnalysisScalarFieldEnum
    having?: AnalysisScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AnalysisCountAggregateInputType | true
    _min?: AnalysisMinAggregateInputType
    _max?: AnalysisMaxAggregateInputType
  }

  export type AnalysisGroupByOutputType = {
    id: string
    address: string
    propertyData: JsonValue
    yieldCalculations: JsonValue
    riskAssessment: JsonValue
    calculatorInputs: JsonValue
    verdict: string
    verdictReason: string
    shareId: string
    createdAt: Date
    _count: AnalysisCountAggregateOutputType | null
    _min: AnalysisMinAggregateOutputType | null
    _max: AnalysisMaxAggregateOutputType | null
  }

  type GetAnalysisGroupByPayload<T extends AnalysisGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AnalysisGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AnalysisGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AnalysisGroupByOutputType[P]>
            : GetScalarType<T[P], AnalysisGroupByOutputType[P]>
        }
      >
    >


  export type AnalysisSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    address?: boolean
    propertyData?: boolean
    yieldCalculations?: boolean
    riskAssessment?: boolean
    calculatorInputs?: boolean
    verdict?: boolean
    verdictReason?: boolean
    shareId?: boolean
    createdAt?: boolean
    designProjects?: boolean | Analysis$designProjectsArgs<ExtArgs>
    _count?: boolean | AnalysisCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["analysis"]>

  export type AnalysisSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    address?: boolean
    propertyData?: boolean
    yieldCalculations?: boolean
    riskAssessment?: boolean
    calculatorInputs?: boolean
    verdict?: boolean
    verdictReason?: boolean
    shareId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["analysis"]>

  export type AnalysisSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    address?: boolean
    propertyData?: boolean
    yieldCalculations?: boolean
    riskAssessment?: boolean
    calculatorInputs?: boolean
    verdict?: boolean
    verdictReason?: boolean
    shareId?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["analysis"]>

  export type AnalysisSelectScalar = {
    id?: boolean
    address?: boolean
    propertyData?: boolean
    yieldCalculations?: boolean
    riskAssessment?: boolean
    calculatorInputs?: boolean
    verdict?: boolean
    verdictReason?: boolean
    shareId?: boolean
    createdAt?: boolean
  }

  export type AnalysisOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "address" | "propertyData" | "yieldCalculations" | "riskAssessment" | "calculatorInputs" | "verdict" | "verdictReason" | "shareId" | "createdAt", ExtArgs["result"]["analysis"]>
  export type AnalysisInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    designProjects?: boolean | Analysis$designProjectsArgs<ExtArgs>
    _count?: boolean | AnalysisCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AnalysisIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type AnalysisIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AnalysisPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Analysis"
    objects: {
      designProjects: Prisma.$DesignProjectPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      address: string
      propertyData: Prisma.JsonValue
      yieldCalculations: Prisma.JsonValue
      riskAssessment: Prisma.JsonValue
      calculatorInputs: Prisma.JsonValue
      verdict: string
      verdictReason: string
      shareId: string
      createdAt: Date
    }, ExtArgs["result"]["analysis"]>
    composites: {}
  }

  type AnalysisGetPayload<S extends boolean | null | undefined | AnalysisDefaultArgs> = $Result.GetResult<Prisma.$AnalysisPayload, S>

  type AnalysisCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AnalysisFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AnalysisCountAggregateInputType | true
    }

  export interface AnalysisDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Analysis'], meta: { name: 'Analysis' } }
    /**
     * Find zero or one Analysis that matches the filter.
     * @param {AnalysisFindUniqueArgs} args - Arguments to find a Analysis
     * @example
     * // Get one Analysis
     * const analysis = await prisma.analysis.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnalysisFindUniqueArgs>(args: SelectSubset<T, AnalysisFindUniqueArgs<ExtArgs>>): Prisma__AnalysisClient<$Result.GetResult<Prisma.$AnalysisPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Analysis that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AnalysisFindUniqueOrThrowArgs} args - Arguments to find a Analysis
     * @example
     * // Get one Analysis
     * const analysis = await prisma.analysis.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnalysisFindUniqueOrThrowArgs>(args: SelectSubset<T, AnalysisFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AnalysisClient<$Result.GetResult<Prisma.$AnalysisPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Analysis that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisFindFirstArgs} args - Arguments to find a Analysis
     * @example
     * // Get one Analysis
     * const analysis = await prisma.analysis.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnalysisFindFirstArgs>(args?: SelectSubset<T, AnalysisFindFirstArgs<ExtArgs>>): Prisma__AnalysisClient<$Result.GetResult<Prisma.$AnalysisPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Analysis that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisFindFirstOrThrowArgs} args - Arguments to find a Analysis
     * @example
     * // Get one Analysis
     * const analysis = await prisma.analysis.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnalysisFindFirstOrThrowArgs>(args?: SelectSubset<T, AnalysisFindFirstOrThrowArgs<ExtArgs>>): Prisma__AnalysisClient<$Result.GetResult<Prisma.$AnalysisPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Analyses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Analyses
     * const analyses = await prisma.analysis.findMany()
     * 
     * // Get first 10 Analyses
     * const analyses = await prisma.analysis.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const analysisWithIdOnly = await prisma.analysis.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AnalysisFindManyArgs>(args?: SelectSubset<T, AnalysisFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalysisPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Analysis.
     * @param {AnalysisCreateArgs} args - Arguments to create a Analysis.
     * @example
     * // Create one Analysis
     * const Analysis = await prisma.analysis.create({
     *   data: {
     *     // ... data to create a Analysis
     *   }
     * })
     * 
     */
    create<T extends AnalysisCreateArgs>(args: SelectSubset<T, AnalysisCreateArgs<ExtArgs>>): Prisma__AnalysisClient<$Result.GetResult<Prisma.$AnalysisPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Analyses.
     * @param {AnalysisCreateManyArgs} args - Arguments to create many Analyses.
     * @example
     * // Create many Analyses
     * const analysis = await prisma.analysis.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AnalysisCreateManyArgs>(args?: SelectSubset<T, AnalysisCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Analyses and returns the data saved in the database.
     * @param {AnalysisCreateManyAndReturnArgs} args - Arguments to create many Analyses.
     * @example
     * // Create many Analyses
     * const analysis = await prisma.analysis.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Analyses and only return the `id`
     * const analysisWithIdOnly = await prisma.analysis.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AnalysisCreateManyAndReturnArgs>(args?: SelectSubset<T, AnalysisCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalysisPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Analysis.
     * @param {AnalysisDeleteArgs} args - Arguments to delete one Analysis.
     * @example
     * // Delete one Analysis
     * const Analysis = await prisma.analysis.delete({
     *   where: {
     *     // ... filter to delete one Analysis
     *   }
     * })
     * 
     */
    delete<T extends AnalysisDeleteArgs>(args: SelectSubset<T, AnalysisDeleteArgs<ExtArgs>>): Prisma__AnalysisClient<$Result.GetResult<Prisma.$AnalysisPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Analysis.
     * @param {AnalysisUpdateArgs} args - Arguments to update one Analysis.
     * @example
     * // Update one Analysis
     * const analysis = await prisma.analysis.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AnalysisUpdateArgs>(args: SelectSubset<T, AnalysisUpdateArgs<ExtArgs>>): Prisma__AnalysisClient<$Result.GetResult<Prisma.$AnalysisPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Analyses.
     * @param {AnalysisDeleteManyArgs} args - Arguments to filter Analyses to delete.
     * @example
     * // Delete a few Analyses
     * const { count } = await prisma.analysis.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AnalysisDeleteManyArgs>(args?: SelectSubset<T, AnalysisDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Analyses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Analyses
     * const analysis = await prisma.analysis.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AnalysisUpdateManyArgs>(args: SelectSubset<T, AnalysisUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Analyses and returns the data updated in the database.
     * @param {AnalysisUpdateManyAndReturnArgs} args - Arguments to update many Analyses.
     * @example
     * // Update many Analyses
     * const analysis = await prisma.analysis.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Analyses and only return the `id`
     * const analysisWithIdOnly = await prisma.analysis.updateManyAndReturn({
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
    updateManyAndReturn<T extends AnalysisUpdateManyAndReturnArgs>(args: SelectSubset<T, AnalysisUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnalysisPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Analysis.
     * @param {AnalysisUpsertArgs} args - Arguments to update or create a Analysis.
     * @example
     * // Update or create a Analysis
     * const analysis = await prisma.analysis.upsert({
     *   create: {
     *     // ... data to create a Analysis
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Analysis we want to update
     *   }
     * })
     */
    upsert<T extends AnalysisUpsertArgs>(args: SelectSubset<T, AnalysisUpsertArgs<ExtArgs>>): Prisma__AnalysisClient<$Result.GetResult<Prisma.$AnalysisPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Analyses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisCountArgs} args - Arguments to filter Analyses to count.
     * @example
     * // Count the number of Analyses
     * const count = await prisma.analysis.count({
     *   where: {
     *     // ... the filter for the Analyses we want to count
     *   }
     * })
    **/
    count<T extends AnalysisCountArgs>(
      args?: Subset<T, AnalysisCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AnalysisCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Analysis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AnalysisAggregateArgs>(args: Subset<T, AnalysisAggregateArgs>): Prisma.PrismaPromise<GetAnalysisAggregateType<T>>

    /**
     * Group by Analysis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnalysisGroupByArgs} args - Group by arguments.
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
      T extends AnalysisGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AnalysisGroupByArgs['orderBy'] }
        : { orderBy?: AnalysisGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AnalysisGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnalysisGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Analysis model
   */
  readonly fields: AnalysisFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Analysis.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AnalysisClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    designProjects<T extends Analysis$designProjectsArgs<ExtArgs> = {}>(args?: Subset<T, Analysis$designProjectsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DesignProjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Analysis model
   */
  interface AnalysisFieldRefs {
    readonly id: FieldRef<"Analysis", 'String'>
    readonly address: FieldRef<"Analysis", 'String'>
    readonly propertyData: FieldRef<"Analysis", 'Json'>
    readonly yieldCalculations: FieldRef<"Analysis", 'Json'>
    readonly riskAssessment: FieldRef<"Analysis", 'Json'>
    readonly calculatorInputs: FieldRef<"Analysis", 'Json'>
    readonly verdict: FieldRef<"Analysis", 'String'>
    readonly verdictReason: FieldRef<"Analysis", 'String'>
    readonly shareId: FieldRef<"Analysis", 'String'>
    readonly createdAt: FieldRef<"Analysis", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Analysis findUnique
   */
  export type AnalysisFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analysis
     */
    select?: AnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analysis
     */
    omit?: AnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisInclude<ExtArgs> | null
    /**
     * Filter, which Analysis to fetch.
     */
    where: AnalysisWhereUniqueInput
  }

  /**
   * Analysis findUniqueOrThrow
   */
  export type AnalysisFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analysis
     */
    select?: AnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analysis
     */
    omit?: AnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisInclude<ExtArgs> | null
    /**
     * Filter, which Analysis to fetch.
     */
    where: AnalysisWhereUniqueInput
  }

  /**
   * Analysis findFirst
   */
  export type AnalysisFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analysis
     */
    select?: AnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analysis
     */
    omit?: AnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisInclude<ExtArgs> | null
    /**
     * Filter, which Analysis to fetch.
     */
    where?: AnalysisWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Analyses to fetch.
     */
    orderBy?: AnalysisOrderByWithRelationInput | AnalysisOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Analyses.
     */
    cursor?: AnalysisWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Analyses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Analyses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Analyses.
     */
    distinct?: AnalysisScalarFieldEnum | AnalysisScalarFieldEnum[]
  }

  /**
   * Analysis findFirstOrThrow
   */
  export type AnalysisFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analysis
     */
    select?: AnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analysis
     */
    omit?: AnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisInclude<ExtArgs> | null
    /**
     * Filter, which Analysis to fetch.
     */
    where?: AnalysisWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Analyses to fetch.
     */
    orderBy?: AnalysisOrderByWithRelationInput | AnalysisOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Analyses.
     */
    cursor?: AnalysisWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Analyses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Analyses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Analyses.
     */
    distinct?: AnalysisScalarFieldEnum | AnalysisScalarFieldEnum[]
  }

  /**
   * Analysis findMany
   */
  export type AnalysisFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analysis
     */
    select?: AnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analysis
     */
    omit?: AnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisInclude<ExtArgs> | null
    /**
     * Filter, which Analyses to fetch.
     */
    where?: AnalysisWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Analyses to fetch.
     */
    orderBy?: AnalysisOrderByWithRelationInput | AnalysisOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Analyses.
     */
    cursor?: AnalysisWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Analyses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Analyses.
     */
    skip?: number
    distinct?: AnalysisScalarFieldEnum | AnalysisScalarFieldEnum[]
  }

  /**
   * Analysis create
   */
  export type AnalysisCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analysis
     */
    select?: AnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analysis
     */
    omit?: AnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisInclude<ExtArgs> | null
    /**
     * The data needed to create a Analysis.
     */
    data: XOR<AnalysisCreateInput, AnalysisUncheckedCreateInput>
  }

  /**
   * Analysis createMany
   */
  export type AnalysisCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Analyses.
     */
    data: AnalysisCreateManyInput | AnalysisCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Analysis createManyAndReturn
   */
  export type AnalysisCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analysis
     */
    select?: AnalysisSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Analysis
     */
    omit?: AnalysisOmit<ExtArgs> | null
    /**
     * The data used to create many Analyses.
     */
    data: AnalysisCreateManyInput | AnalysisCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Analysis update
   */
  export type AnalysisUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analysis
     */
    select?: AnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analysis
     */
    omit?: AnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisInclude<ExtArgs> | null
    /**
     * The data needed to update a Analysis.
     */
    data: XOR<AnalysisUpdateInput, AnalysisUncheckedUpdateInput>
    /**
     * Choose, which Analysis to update.
     */
    where: AnalysisWhereUniqueInput
  }

  /**
   * Analysis updateMany
   */
  export type AnalysisUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Analyses.
     */
    data: XOR<AnalysisUpdateManyMutationInput, AnalysisUncheckedUpdateManyInput>
    /**
     * Filter which Analyses to update
     */
    where?: AnalysisWhereInput
    /**
     * Limit how many Analyses to update.
     */
    limit?: number
  }

  /**
   * Analysis updateManyAndReturn
   */
  export type AnalysisUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analysis
     */
    select?: AnalysisSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Analysis
     */
    omit?: AnalysisOmit<ExtArgs> | null
    /**
     * The data used to update Analyses.
     */
    data: XOR<AnalysisUpdateManyMutationInput, AnalysisUncheckedUpdateManyInput>
    /**
     * Filter which Analyses to update
     */
    where?: AnalysisWhereInput
    /**
     * Limit how many Analyses to update.
     */
    limit?: number
  }

  /**
   * Analysis upsert
   */
  export type AnalysisUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analysis
     */
    select?: AnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analysis
     */
    omit?: AnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisInclude<ExtArgs> | null
    /**
     * The filter to search for the Analysis to update in case it exists.
     */
    where: AnalysisWhereUniqueInput
    /**
     * In case the Analysis found by the `where` argument doesn't exist, create a new Analysis with this data.
     */
    create: XOR<AnalysisCreateInput, AnalysisUncheckedCreateInput>
    /**
     * In case the Analysis was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AnalysisUpdateInput, AnalysisUncheckedUpdateInput>
  }

  /**
   * Analysis delete
   */
  export type AnalysisDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analysis
     */
    select?: AnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analysis
     */
    omit?: AnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisInclude<ExtArgs> | null
    /**
     * Filter which Analysis to delete.
     */
    where: AnalysisWhereUniqueInput
  }

  /**
   * Analysis deleteMany
   */
  export type AnalysisDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Analyses to delete
     */
    where?: AnalysisWhereInput
    /**
     * Limit how many Analyses to delete.
     */
    limit?: number
  }

  /**
   * Analysis.designProjects
   */
  export type Analysis$designProjectsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignProject
     */
    select?: DesignProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignProject
     */
    omit?: DesignProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignProjectInclude<ExtArgs> | null
    where?: DesignProjectWhereInput
    orderBy?: DesignProjectOrderByWithRelationInput | DesignProjectOrderByWithRelationInput[]
    cursor?: DesignProjectWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DesignProjectScalarFieldEnum | DesignProjectScalarFieldEnum[]
  }

  /**
   * Analysis without action
   */
  export type AnalysisDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analysis
     */
    select?: AnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analysis
     */
    omit?: AnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisInclude<ExtArgs> | null
  }


  /**
   * Model DesignProject
   */

  export type AggregateDesignProject = {
    _count: DesignProjectCountAggregateOutputType | null
    _min: DesignProjectMinAggregateOutputType | null
    _max: DesignProjectMaxAggregateOutputType | null
  }

  export type DesignProjectMinAggregateOutputType = {
    id: string | null
    userId: string | null
    name: string | null
    propertyAddress: string | null
    linkedAnalysisId: string | null
    targetPersona: string | null
    budget: string | null
    metalFinish: string | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DesignProjectMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    name: string | null
    propertyAddress: string | null
    linkedAnalysisId: string | null
    targetPersona: string | null
    budget: string | null
    metalFinish: string | null
    status: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DesignProjectCountAggregateOutputType = {
    id: number
    userId: number
    name: number
    propertyAddress: number
    linkedAnalysisId: number
    targetPersona: number
    budget: number
    metalFinish: number
    status: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type DesignProjectMinAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    propertyAddress?: true
    linkedAnalysisId?: true
    targetPersona?: true
    budget?: true
    metalFinish?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DesignProjectMaxAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    propertyAddress?: true
    linkedAnalysisId?: true
    targetPersona?: true
    budget?: true
    metalFinish?: true
    status?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DesignProjectCountAggregateInputType = {
    id?: true
    userId?: true
    name?: true
    propertyAddress?: true
    linkedAnalysisId?: true
    targetPersona?: true
    budget?: true
    metalFinish?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type DesignProjectAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DesignProject to aggregate.
     */
    where?: DesignProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DesignProjects to fetch.
     */
    orderBy?: DesignProjectOrderByWithRelationInput | DesignProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DesignProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DesignProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DesignProjects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DesignProjects
    **/
    _count?: true | DesignProjectCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DesignProjectMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DesignProjectMaxAggregateInputType
  }

  export type GetDesignProjectAggregateType<T extends DesignProjectAggregateArgs> = {
        [P in keyof T & keyof AggregateDesignProject]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDesignProject[P]>
      : GetScalarType<T[P], AggregateDesignProject[P]>
  }




  export type DesignProjectGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DesignProjectWhereInput
    orderBy?: DesignProjectOrderByWithAggregationInput | DesignProjectOrderByWithAggregationInput[]
    by: DesignProjectScalarFieldEnum[] | DesignProjectScalarFieldEnum
    having?: DesignProjectScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DesignProjectCountAggregateInputType | true
    _min?: DesignProjectMinAggregateInputType
    _max?: DesignProjectMaxAggregateInputType
  }

  export type DesignProjectGroupByOutputType = {
    id: string
    userId: string | null
    name: string
    propertyAddress: string | null
    linkedAnalysisId: string | null
    targetPersona: string
    budget: string
    metalFinish: string
    status: string
    createdAt: Date
    updatedAt: Date
    _count: DesignProjectCountAggregateOutputType | null
    _min: DesignProjectMinAggregateOutputType | null
    _max: DesignProjectMaxAggregateOutputType | null
  }

  type GetDesignProjectGroupByPayload<T extends DesignProjectGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DesignProjectGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DesignProjectGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DesignProjectGroupByOutputType[P]>
            : GetScalarType<T[P], DesignProjectGroupByOutputType[P]>
        }
      >
    >


  export type DesignProjectSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    name?: boolean
    propertyAddress?: boolean
    linkedAnalysisId?: boolean
    targetPersona?: boolean
    budget?: boolean
    metalFinish?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    linkedAnalysis?: boolean | DesignProject$linkedAnalysisArgs<ExtArgs>
    rooms?: boolean | DesignProject$roomsArgs<ExtArgs>
    cartItems?: boolean | DesignProject$cartItemsArgs<ExtArgs>
    finishSchedule?: boolean | DesignProject$finishScheduleArgs<ExtArgs>
    _count?: boolean | DesignProjectCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["designProject"]>

  export type DesignProjectSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    name?: boolean
    propertyAddress?: boolean
    linkedAnalysisId?: boolean
    targetPersona?: boolean
    budget?: boolean
    metalFinish?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    linkedAnalysis?: boolean | DesignProject$linkedAnalysisArgs<ExtArgs>
  }, ExtArgs["result"]["designProject"]>

  export type DesignProjectSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    name?: boolean
    propertyAddress?: boolean
    linkedAnalysisId?: boolean
    targetPersona?: boolean
    budget?: boolean
    metalFinish?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    linkedAnalysis?: boolean | DesignProject$linkedAnalysisArgs<ExtArgs>
  }, ExtArgs["result"]["designProject"]>

  export type DesignProjectSelectScalar = {
    id?: boolean
    userId?: boolean
    name?: boolean
    propertyAddress?: boolean
    linkedAnalysisId?: boolean
    targetPersona?: boolean
    budget?: boolean
    metalFinish?: boolean
    status?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type DesignProjectOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "name" | "propertyAddress" | "linkedAnalysisId" | "targetPersona" | "budget" | "metalFinish" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["designProject"]>
  export type DesignProjectInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    linkedAnalysis?: boolean | DesignProject$linkedAnalysisArgs<ExtArgs>
    rooms?: boolean | DesignProject$roomsArgs<ExtArgs>
    cartItems?: boolean | DesignProject$cartItemsArgs<ExtArgs>
    finishSchedule?: boolean | DesignProject$finishScheduleArgs<ExtArgs>
    _count?: boolean | DesignProjectCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DesignProjectIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    linkedAnalysis?: boolean | DesignProject$linkedAnalysisArgs<ExtArgs>
  }
  export type DesignProjectIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    linkedAnalysis?: boolean | DesignProject$linkedAnalysisArgs<ExtArgs>
  }

  export type $DesignProjectPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DesignProject"
    objects: {
      linkedAnalysis: Prisma.$AnalysisPayload<ExtArgs> | null
      rooms: Prisma.$DesignRoomPayload<ExtArgs>[]
      cartItems: Prisma.$ShoppingCartItemPayload<ExtArgs>[]
      finishSchedule: Prisma.$FinishSchedulePayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string | null
      name: string
      propertyAddress: string | null
      linkedAnalysisId: string | null
      targetPersona: string
      budget: string
      metalFinish: string
      status: string
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["designProject"]>
    composites: {}
  }

  type DesignProjectGetPayload<S extends boolean | null | undefined | DesignProjectDefaultArgs> = $Result.GetResult<Prisma.$DesignProjectPayload, S>

  type DesignProjectCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DesignProjectFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DesignProjectCountAggregateInputType | true
    }

  export interface DesignProjectDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DesignProject'], meta: { name: 'DesignProject' } }
    /**
     * Find zero or one DesignProject that matches the filter.
     * @param {DesignProjectFindUniqueArgs} args - Arguments to find a DesignProject
     * @example
     * // Get one DesignProject
     * const designProject = await prisma.designProject.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DesignProjectFindUniqueArgs>(args: SelectSubset<T, DesignProjectFindUniqueArgs<ExtArgs>>): Prisma__DesignProjectClient<$Result.GetResult<Prisma.$DesignProjectPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DesignProject that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DesignProjectFindUniqueOrThrowArgs} args - Arguments to find a DesignProject
     * @example
     * // Get one DesignProject
     * const designProject = await prisma.designProject.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DesignProjectFindUniqueOrThrowArgs>(args: SelectSubset<T, DesignProjectFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DesignProjectClient<$Result.GetResult<Prisma.$DesignProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DesignProject that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignProjectFindFirstArgs} args - Arguments to find a DesignProject
     * @example
     * // Get one DesignProject
     * const designProject = await prisma.designProject.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DesignProjectFindFirstArgs>(args?: SelectSubset<T, DesignProjectFindFirstArgs<ExtArgs>>): Prisma__DesignProjectClient<$Result.GetResult<Prisma.$DesignProjectPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DesignProject that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignProjectFindFirstOrThrowArgs} args - Arguments to find a DesignProject
     * @example
     * // Get one DesignProject
     * const designProject = await prisma.designProject.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DesignProjectFindFirstOrThrowArgs>(args?: SelectSubset<T, DesignProjectFindFirstOrThrowArgs<ExtArgs>>): Prisma__DesignProjectClient<$Result.GetResult<Prisma.$DesignProjectPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DesignProjects that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignProjectFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DesignProjects
     * const designProjects = await prisma.designProject.findMany()
     * 
     * // Get first 10 DesignProjects
     * const designProjects = await prisma.designProject.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const designProjectWithIdOnly = await prisma.designProject.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DesignProjectFindManyArgs>(args?: SelectSubset<T, DesignProjectFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DesignProjectPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DesignProject.
     * @param {DesignProjectCreateArgs} args - Arguments to create a DesignProject.
     * @example
     * // Create one DesignProject
     * const DesignProject = await prisma.designProject.create({
     *   data: {
     *     // ... data to create a DesignProject
     *   }
     * })
     * 
     */
    create<T extends DesignProjectCreateArgs>(args: SelectSubset<T, DesignProjectCreateArgs<ExtArgs>>): Prisma__DesignProjectClient<$Result.GetResult<Prisma.$DesignProjectPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DesignProjects.
     * @param {DesignProjectCreateManyArgs} args - Arguments to create many DesignProjects.
     * @example
     * // Create many DesignProjects
     * const designProject = await prisma.designProject.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DesignProjectCreateManyArgs>(args?: SelectSubset<T, DesignProjectCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DesignProjects and returns the data saved in the database.
     * @param {DesignProjectCreateManyAndReturnArgs} args - Arguments to create many DesignProjects.
     * @example
     * // Create many DesignProjects
     * const designProject = await prisma.designProject.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DesignProjects and only return the `id`
     * const designProjectWithIdOnly = await prisma.designProject.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DesignProjectCreateManyAndReturnArgs>(args?: SelectSubset<T, DesignProjectCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DesignProjectPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DesignProject.
     * @param {DesignProjectDeleteArgs} args - Arguments to delete one DesignProject.
     * @example
     * // Delete one DesignProject
     * const DesignProject = await prisma.designProject.delete({
     *   where: {
     *     // ... filter to delete one DesignProject
     *   }
     * })
     * 
     */
    delete<T extends DesignProjectDeleteArgs>(args: SelectSubset<T, DesignProjectDeleteArgs<ExtArgs>>): Prisma__DesignProjectClient<$Result.GetResult<Prisma.$DesignProjectPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DesignProject.
     * @param {DesignProjectUpdateArgs} args - Arguments to update one DesignProject.
     * @example
     * // Update one DesignProject
     * const designProject = await prisma.designProject.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DesignProjectUpdateArgs>(args: SelectSubset<T, DesignProjectUpdateArgs<ExtArgs>>): Prisma__DesignProjectClient<$Result.GetResult<Prisma.$DesignProjectPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DesignProjects.
     * @param {DesignProjectDeleteManyArgs} args - Arguments to filter DesignProjects to delete.
     * @example
     * // Delete a few DesignProjects
     * const { count } = await prisma.designProject.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DesignProjectDeleteManyArgs>(args?: SelectSubset<T, DesignProjectDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DesignProjects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignProjectUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DesignProjects
     * const designProject = await prisma.designProject.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DesignProjectUpdateManyArgs>(args: SelectSubset<T, DesignProjectUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DesignProjects and returns the data updated in the database.
     * @param {DesignProjectUpdateManyAndReturnArgs} args - Arguments to update many DesignProjects.
     * @example
     * // Update many DesignProjects
     * const designProject = await prisma.designProject.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DesignProjects and only return the `id`
     * const designProjectWithIdOnly = await prisma.designProject.updateManyAndReturn({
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
    updateManyAndReturn<T extends DesignProjectUpdateManyAndReturnArgs>(args: SelectSubset<T, DesignProjectUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DesignProjectPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DesignProject.
     * @param {DesignProjectUpsertArgs} args - Arguments to update or create a DesignProject.
     * @example
     * // Update or create a DesignProject
     * const designProject = await prisma.designProject.upsert({
     *   create: {
     *     // ... data to create a DesignProject
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DesignProject we want to update
     *   }
     * })
     */
    upsert<T extends DesignProjectUpsertArgs>(args: SelectSubset<T, DesignProjectUpsertArgs<ExtArgs>>): Prisma__DesignProjectClient<$Result.GetResult<Prisma.$DesignProjectPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DesignProjects.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignProjectCountArgs} args - Arguments to filter DesignProjects to count.
     * @example
     * // Count the number of DesignProjects
     * const count = await prisma.designProject.count({
     *   where: {
     *     // ... the filter for the DesignProjects we want to count
     *   }
     * })
    **/
    count<T extends DesignProjectCountArgs>(
      args?: Subset<T, DesignProjectCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DesignProjectCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DesignProject.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignProjectAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DesignProjectAggregateArgs>(args: Subset<T, DesignProjectAggregateArgs>): Prisma.PrismaPromise<GetDesignProjectAggregateType<T>>

    /**
     * Group by DesignProject.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignProjectGroupByArgs} args - Group by arguments.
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
      T extends DesignProjectGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DesignProjectGroupByArgs['orderBy'] }
        : { orderBy?: DesignProjectGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, DesignProjectGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDesignProjectGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DesignProject model
   */
  readonly fields: DesignProjectFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DesignProject.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DesignProjectClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    linkedAnalysis<T extends DesignProject$linkedAnalysisArgs<ExtArgs> = {}>(args?: Subset<T, DesignProject$linkedAnalysisArgs<ExtArgs>>): Prisma__AnalysisClient<$Result.GetResult<Prisma.$AnalysisPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    rooms<T extends DesignProject$roomsArgs<ExtArgs> = {}>(args?: Subset<T, DesignProject$roomsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DesignRoomPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    cartItems<T extends DesignProject$cartItemsArgs<ExtArgs> = {}>(args?: Subset<T, DesignProject$cartItemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShoppingCartItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    finishSchedule<T extends DesignProject$finishScheduleArgs<ExtArgs> = {}>(args?: Subset<T, DesignProject$finishScheduleArgs<ExtArgs>>): Prisma__FinishScheduleClient<$Result.GetResult<Prisma.$FinishSchedulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the DesignProject model
   */
  interface DesignProjectFieldRefs {
    readonly id: FieldRef<"DesignProject", 'String'>
    readonly userId: FieldRef<"DesignProject", 'String'>
    readonly name: FieldRef<"DesignProject", 'String'>
    readonly propertyAddress: FieldRef<"DesignProject", 'String'>
    readonly linkedAnalysisId: FieldRef<"DesignProject", 'String'>
    readonly targetPersona: FieldRef<"DesignProject", 'String'>
    readonly budget: FieldRef<"DesignProject", 'String'>
    readonly metalFinish: FieldRef<"DesignProject", 'String'>
    readonly status: FieldRef<"DesignProject", 'String'>
    readonly createdAt: FieldRef<"DesignProject", 'DateTime'>
    readonly updatedAt: FieldRef<"DesignProject", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DesignProject findUnique
   */
  export type DesignProjectFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignProject
     */
    select?: DesignProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignProject
     */
    omit?: DesignProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignProjectInclude<ExtArgs> | null
    /**
     * Filter, which DesignProject to fetch.
     */
    where: DesignProjectWhereUniqueInput
  }

  /**
   * DesignProject findUniqueOrThrow
   */
  export type DesignProjectFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignProject
     */
    select?: DesignProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignProject
     */
    omit?: DesignProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignProjectInclude<ExtArgs> | null
    /**
     * Filter, which DesignProject to fetch.
     */
    where: DesignProjectWhereUniqueInput
  }

  /**
   * DesignProject findFirst
   */
  export type DesignProjectFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignProject
     */
    select?: DesignProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignProject
     */
    omit?: DesignProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignProjectInclude<ExtArgs> | null
    /**
     * Filter, which DesignProject to fetch.
     */
    where?: DesignProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DesignProjects to fetch.
     */
    orderBy?: DesignProjectOrderByWithRelationInput | DesignProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DesignProjects.
     */
    cursor?: DesignProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DesignProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DesignProjects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DesignProjects.
     */
    distinct?: DesignProjectScalarFieldEnum | DesignProjectScalarFieldEnum[]
  }

  /**
   * DesignProject findFirstOrThrow
   */
  export type DesignProjectFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignProject
     */
    select?: DesignProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignProject
     */
    omit?: DesignProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignProjectInclude<ExtArgs> | null
    /**
     * Filter, which DesignProject to fetch.
     */
    where?: DesignProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DesignProjects to fetch.
     */
    orderBy?: DesignProjectOrderByWithRelationInput | DesignProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DesignProjects.
     */
    cursor?: DesignProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DesignProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DesignProjects.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DesignProjects.
     */
    distinct?: DesignProjectScalarFieldEnum | DesignProjectScalarFieldEnum[]
  }

  /**
   * DesignProject findMany
   */
  export type DesignProjectFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignProject
     */
    select?: DesignProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignProject
     */
    omit?: DesignProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignProjectInclude<ExtArgs> | null
    /**
     * Filter, which DesignProjects to fetch.
     */
    where?: DesignProjectWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DesignProjects to fetch.
     */
    orderBy?: DesignProjectOrderByWithRelationInput | DesignProjectOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DesignProjects.
     */
    cursor?: DesignProjectWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DesignProjects from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DesignProjects.
     */
    skip?: number
    distinct?: DesignProjectScalarFieldEnum | DesignProjectScalarFieldEnum[]
  }

  /**
   * DesignProject create
   */
  export type DesignProjectCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignProject
     */
    select?: DesignProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignProject
     */
    omit?: DesignProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignProjectInclude<ExtArgs> | null
    /**
     * The data needed to create a DesignProject.
     */
    data: XOR<DesignProjectCreateInput, DesignProjectUncheckedCreateInput>
  }

  /**
   * DesignProject createMany
   */
  export type DesignProjectCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DesignProjects.
     */
    data: DesignProjectCreateManyInput | DesignProjectCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DesignProject createManyAndReturn
   */
  export type DesignProjectCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignProject
     */
    select?: DesignProjectSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DesignProject
     */
    omit?: DesignProjectOmit<ExtArgs> | null
    /**
     * The data used to create many DesignProjects.
     */
    data: DesignProjectCreateManyInput | DesignProjectCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignProjectIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DesignProject update
   */
  export type DesignProjectUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignProject
     */
    select?: DesignProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignProject
     */
    omit?: DesignProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignProjectInclude<ExtArgs> | null
    /**
     * The data needed to update a DesignProject.
     */
    data: XOR<DesignProjectUpdateInput, DesignProjectUncheckedUpdateInput>
    /**
     * Choose, which DesignProject to update.
     */
    where: DesignProjectWhereUniqueInput
  }

  /**
   * DesignProject updateMany
   */
  export type DesignProjectUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DesignProjects.
     */
    data: XOR<DesignProjectUpdateManyMutationInput, DesignProjectUncheckedUpdateManyInput>
    /**
     * Filter which DesignProjects to update
     */
    where?: DesignProjectWhereInput
    /**
     * Limit how many DesignProjects to update.
     */
    limit?: number
  }

  /**
   * DesignProject updateManyAndReturn
   */
  export type DesignProjectUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignProject
     */
    select?: DesignProjectSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DesignProject
     */
    omit?: DesignProjectOmit<ExtArgs> | null
    /**
     * The data used to update DesignProjects.
     */
    data: XOR<DesignProjectUpdateManyMutationInput, DesignProjectUncheckedUpdateManyInput>
    /**
     * Filter which DesignProjects to update
     */
    where?: DesignProjectWhereInput
    /**
     * Limit how many DesignProjects to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignProjectIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DesignProject upsert
   */
  export type DesignProjectUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignProject
     */
    select?: DesignProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignProject
     */
    omit?: DesignProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignProjectInclude<ExtArgs> | null
    /**
     * The filter to search for the DesignProject to update in case it exists.
     */
    where: DesignProjectWhereUniqueInput
    /**
     * In case the DesignProject found by the `where` argument doesn't exist, create a new DesignProject with this data.
     */
    create: XOR<DesignProjectCreateInput, DesignProjectUncheckedCreateInput>
    /**
     * In case the DesignProject was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DesignProjectUpdateInput, DesignProjectUncheckedUpdateInput>
  }

  /**
   * DesignProject delete
   */
  export type DesignProjectDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignProject
     */
    select?: DesignProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignProject
     */
    omit?: DesignProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignProjectInclude<ExtArgs> | null
    /**
     * Filter which DesignProject to delete.
     */
    where: DesignProjectWhereUniqueInput
  }

  /**
   * DesignProject deleteMany
   */
  export type DesignProjectDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DesignProjects to delete
     */
    where?: DesignProjectWhereInput
    /**
     * Limit how many DesignProjects to delete.
     */
    limit?: number
  }

  /**
   * DesignProject.linkedAnalysis
   */
  export type DesignProject$linkedAnalysisArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Analysis
     */
    select?: AnalysisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Analysis
     */
    omit?: AnalysisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnalysisInclude<ExtArgs> | null
    where?: AnalysisWhereInput
  }

  /**
   * DesignProject.rooms
   */
  export type DesignProject$roomsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignRoom
     */
    select?: DesignRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignRoom
     */
    omit?: DesignRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignRoomInclude<ExtArgs> | null
    where?: DesignRoomWhereInput
    orderBy?: DesignRoomOrderByWithRelationInput | DesignRoomOrderByWithRelationInput[]
    cursor?: DesignRoomWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DesignRoomScalarFieldEnum | DesignRoomScalarFieldEnum[]
  }

  /**
   * DesignProject.cartItems
   */
  export type DesignProject$cartItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShoppingCartItem
     */
    select?: ShoppingCartItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShoppingCartItem
     */
    omit?: ShoppingCartItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShoppingCartItemInclude<ExtArgs> | null
    where?: ShoppingCartItemWhereInput
    orderBy?: ShoppingCartItemOrderByWithRelationInput | ShoppingCartItemOrderByWithRelationInput[]
    cursor?: ShoppingCartItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ShoppingCartItemScalarFieldEnum | ShoppingCartItemScalarFieldEnum[]
  }

  /**
   * DesignProject.finishSchedule
   */
  export type DesignProject$finishScheduleArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinishSchedule
     */
    select?: FinishScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinishSchedule
     */
    omit?: FinishScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinishScheduleInclude<ExtArgs> | null
    where?: FinishScheduleWhereInput
  }

  /**
   * DesignProject without action
   */
  export type DesignProjectDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignProject
     */
    select?: DesignProjectSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignProject
     */
    omit?: DesignProjectOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignProjectInclude<ExtArgs> | null
  }


  /**
   * Model DesignRoom
   */

  export type AggregateDesignRoom = {
    _count: DesignRoomCountAggregateOutputType | null
    _avg: DesignRoomAvgAggregateOutputType | null
    _sum: DesignRoomSumAggregateOutputType | null
    _min: DesignRoomMinAggregateOutputType | null
    _max: DesignRoomMaxAggregateOutputType | null
  }

  export type DesignRoomAvgAggregateOutputType = {
    widthFt: number | null
    lengthFt: number | null
    heightFt: number | null
    sqft: number | null
    selectedRender: number | null
  }

  export type DesignRoomSumAggregateOutputType = {
    widthFt: number | null
    lengthFt: number | null
    heightFt: number | null
    sqft: number | null
    selectedRender: number | null
  }

  export type DesignRoomMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    roomType: string | null
    name: string | null
    widthFt: number | null
    lengthFt: number | null
    heightFt: number | null
    sqft: number | null
    selectedRender: number | null
    styleNotes: string | null
    generationStatus: string | null
    generationError: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DesignRoomMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    roomType: string | null
    name: string | null
    widthFt: number | null
    lengthFt: number | null
    heightFt: number | null
    sqft: number | null
    selectedRender: number | null
    styleNotes: string | null
    generationStatus: string | null
    generationError: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DesignRoomCountAggregateOutputType = {
    id: number
    projectId: number
    roomType: number
    name: number
    widthFt: number
    lengthFt: number
    heightFt: number
    sqft: number
    originalPhotos: number
    photoAnalysis: number
    renderedImages: number
    selectedRender: number
    styleNotes: number
    generationStatus: number
    generationError: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type DesignRoomAvgAggregateInputType = {
    widthFt?: true
    lengthFt?: true
    heightFt?: true
    sqft?: true
    selectedRender?: true
  }

  export type DesignRoomSumAggregateInputType = {
    widthFt?: true
    lengthFt?: true
    heightFt?: true
    sqft?: true
    selectedRender?: true
  }

  export type DesignRoomMinAggregateInputType = {
    id?: true
    projectId?: true
    roomType?: true
    name?: true
    widthFt?: true
    lengthFt?: true
    heightFt?: true
    sqft?: true
    selectedRender?: true
    styleNotes?: true
    generationStatus?: true
    generationError?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DesignRoomMaxAggregateInputType = {
    id?: true
    projectId?: true
    roomType?: true
    name?: true
    widthFt?: true
    lengthFt?: true
    heightFt?: true
    sqft?: true
    selectedRender?: true
    styleNotes?: true
    generationStatus?: true
    generationError?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DesignRoomCountAggregateInputType = {
    id?: true
    projectId?: true
    roomType?: true
    name?: true
    widthFt?: true
    lengthFt?: true
    heightFt?: true
    sqft?: true
    originalPhotos?: true
    photoAnalysis?: true
    renderedImages?: true
    selectedRender?: true
    styleNotes?: true
    generationStatus?: true
    generationError?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type DesignRoomAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DesignRoom to aggregate.
     */
    where?: DesignRoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DesignRooms to fetch.
     */
    orderBy?: DesignRoomOrderByWithRelationInput | DesignRoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DesignRoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DesignRooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DesignRooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DesignRooms
    **/
    _count?: true | DesignRoomCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DesignRoomAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DesignRoomSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DesignRoomMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DesignRoomMaxAggregateInputType
  }

  export type GetDesignRoomAggregateType<T extends DesignRoomAggregateArgs> = {
        [P in keyof T & keyof AggregateDesignRoom]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDesignRoom[P]>
      : GetScalarType<T[P], AggregateDesignRoom[P]>
  }




  export type DesignRoomGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DesignRoomWhereInput
    orderBy?: DesignRoomOrderByWithAggregationInput | DesignRoomOrderByWithAggregationInput[]
    by: DesignRoomScalarFieldEnum[] | DesignRoomScalarFieldEnum
    having?: DesignRoomScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DesignRoomCountAggregateInputType | true
    _avg?: DesignRoomAvgAggregateInputType
    _sum?: DesignRoomSumAggregateInputType
    _min?: DesignRoomMinAggregateInputType
    _max?: DesignRoomMaxAggregateInputType
  }

  export type DesignRoomGroupByOutputType = {
    id: string
    projectId: string
    roomType: string
    name: string
    widthFt: number | null
    lengthFt: number | null
    heightFt: number | null
    sqft: number | null
    originalPhotos: JsonValue
    photoAnalysis: JsonValue | null
    renderedImages: JsonValue | null
    selectedRender: number | null
    styleNotes: string | null
    generationStatus: string
    generationError: string | null
    createdAt: Date
    updatedAt: Date
    _count: DesignRoomCountAggregateOutputType | null
    _avg: DesignRoomAvgAggregateOutputType | null
    _sum: DesignRoomSumAggregateOutputType | null
    _min: DesignRoomMinAggregateOutputType | null
    _max: DesignRoomMaxAggregateOutputType | null
  }

  type GetDesignRoomGroupByPayload<T extends DesignRoomGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DesignRoomGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DesignRoomGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DesignRoomGroupByOutputType[P]>
            : GetScalarType<T[P], DesignRoomGroupByOutputType[P]>
        }
      >
    >


  export type DesignRoomSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    roomType?: boolean
    name?: boolean
    widthFt?: boolean
    lengthFt?: boolean
    heightFt?: boolean
    sqft?: boolean
    originalPhotos?: boolean
    photoAnalysis?: boolean
    renderedImages?: boolean
    selectedRender?: boolean
    styleNotes?: boolean
    generationStatus?: boolean
    generationError?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
    products?: boolean | DesignRoom$productsArgs<ExtArgs>
    _count?: boolean | DesignRoomCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["designRoom"]>

  export type DesignRoomSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    roomType?: boolean
    name?: boolean
    widthFt?: boolean
    lengthFt?: boolean
    heightFt?: boolean
    sqft?: boolean
    originalPhotos?: boolean
    photoAnalysis?: boolean
    renderedImages?: boolean
    selectedRender?: boolean
    styleNotes?: boolean
    generationStatus?: boolean
    generationError?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["designRoom"]>

  export type DesignRoomSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    roomType?: boolean
    name?: boolean
    widthFt?: boolean
    lengthFt?: boolean
    heightFt?: boolean
    sqft?: boolean
    originalPhotos?: boolean
    photoAnalysis?: boolean
    renderedImages?: boolean
    selectedRender?: boolean
    styleNotes?: boolean
    generationStatus?: boolean
    generationError?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["designRoom"]>

  export type DesignRoomSelectScalar = {
    id?: boolean
    projectId?: boolean
    roomType?: boolean
    name?: boolean
    widthFt?: boolean
    lengthFt?: boolean
    heightFt?: boolean
    sqft?: boolean
    originalPhotos?: boolean
    photoAnalysis?: boolean
    renderedImages?: boolean
    selectedRender?: boolean
    styleNotes?: boolean
    generationStatus?: boolean
    generationError?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type DesignRoomOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "roomType" | "name" | "widthFt" | "lengthFt" | "heightFt" | "sqft" | "originalPhotos" | "photoAnalysis" | "renderedImages" | "selectedRender" | "styleNotes" | "generationStatus" | "generationError" | "createdAt" | "updatedAt", ExtArgs["result"]["designRoom"]>
  export type DesignRoomInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
    products?: boolean | DesignRoom$productsArgs<ExtArgs>
    _count?: boolean | DesignRoomCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DesignRoomIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
  }
  export type DesignRoomIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
  }

  export type $DesignRoomPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DesignRoom"
    objects: {
      project: Prisma.$DesignProjectPayload<ExtArgs>
      products: Prisma.$RoomProductPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      roomType: string
      name: string
      widthFt: number | null
      lengthFt: number | null
      heightFt: number | null
      sqft: number | null
      originalPhotos: Prisma.JsonValue
      photoAnalysis: Prisma.JsonValue | null
      renderedImages: Prisma.JsonValue | null
      selectedRender: number | null
      styleNotes: string | null
      generationStatus: string
      generationError: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["designRoom"]>
    composites: {}
  }

  type DesignRoomGetPayload<S extends boolean | null | undefined | DesignRoomDefaultArgs> = $Result.GetResult<Prisma.$DesignRoomPayload, S>

  type DesignRoomCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DesignRoomFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DesignRoomCountAggregateInputType | true
    }

  export interface DesignRoomDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DesignRoom'], meta: { name: 'DesignRoom' } }
    /**
     * Find zero or one DesignRoom that matches the filter.
     * @param {DesignRoomFindUniqueArgs} args - Arguments to find a DesignRoom
     * @example
     * // Get one DesignRoom
     * const designRoom = await prisma.designRoom.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DesignRoomFindUniqueArgs>(args: SelectSubset<T, DesignRoomFindUniqueArgs<ExtArgs>>): Prisma__DesignRoomClient<$Result.GetResult<Prisma.$DesignRoomPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DesignRoom that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DesignRoomFindUniqueOrThrowArgs} args - Arguments to find a DesignRoom
     * @example
     * // Get one DesignRoom
     * const designRoom = await prisma.designRoom.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DesignRoomFindUniqueOrThrowArgs>(args: SelectSubset<T, DesignRoomFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DesignRoomClient<$Result.GetResult<Prisma.$DesignRoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DesignRoom that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignRoomFindFirstArgs} args - Arguments to find a DesignRoom
     * @example
     * // Get one DesignRoom
     * const designRoom = await prisma.designRoom.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DesignRoomFindFirstArgs>(args?: SelectSubset<T, DesignRoomFindFirstArgs<ExtArgs>>): Prisma__DesignRoomClient<$Result.GetResult<Prisma.$DesignRoomPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DesignRoom that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignRoomFindFirstOrThrowArgs} args - Arguments to find a DesignRoom
     * @example
     * // Get one DesignRoom
     * const designRoom = await prisma.designRoom.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DesignRoomFindFirstOrThrowArgs>(args?: SelectSubset<T, DesignRoomFindFirstOrThrowArgs<ExtArgs>>): Prisma__DesignRoomClient<$Result.GetResult<Prisma.$DesignRoomPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DesignRooms that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignRoomFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DesignRooms
     * const designRooms = await prisma.designRoom.findMany()
     * 
     * // Get first 10 DesignRooms
     * const designRooms = await prisma.designRoom.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const designRoomWithIdOnly = await prisma.designRoom.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DesignRoomFindManyArgs>(args?: SelectSubset<T, DesignRoomFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DesignRoomPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DesignRoom.
     * @param {DesignRoomCreateArgs} args - Arguments to create a DesignRoom.
     * @example
     * // Create one DesignRoom
     * const DesignRoom = await prisma.designRoom.create({
     *   data: {
     *     // ... data to create a DesignRoom
     *   }
     * })
     * 
     */
    create<T extends DesignRoomCreateArgs>(args: SelectSubset<T, DesignRoomCreateArgs<ExtArgs>>): Prisma__DesignRoomClient<$Result.GetResult<Prisma.$DesignRoomPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DesignRooms.
     * @param {DesignRoomCreateManyArgs} args - Arguments to create many DesignRooms.
     * @example
     * // Create many DesignRooms
     * const designRoom = await prisma.designRoom.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DesignRoomCreateManyArgs>(args?: SelectSubset<T, DesignRoomCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DesignRooms and returns the data saved in the database.
     * @param {DesignRoomCreateManyAndReturnArgs} args - Arguments to create many DesignRooms.
     * @example
     * // Create many DesignRooms
     * const designRoom = await prisma.designRoom.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DesignRooms and only return the `id`
     * const designRoomWithIdOnly = await prisma.designRoom.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DesignRoomCreateManyAndReturnArgs>(args?: SelectSubset<T, DesignRoomCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DesignRoomPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DesignRoom.
     * @param {DesignRoomDeleteArgs} args - Arguments to delete one DesignRoom.
     * @example
     * // Delete one DesignRoom
     * const DesignRoom = await prisma.designRoom.delete({
     *   where: {
     *     // ... filter to delete one DesignRoom
     *   }
     * })
     * 
     */
    delete<T extends DesignRoomDeleteArgs>(args: SelectSubset<T, DesignRoomDeleteArgs<ExtArgs>>): Prisma__DesignRoomClient<$Result.GetResult<Prisma.$DesignRoomPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DesignRoom.
     * @param {DesignRoomUpdateArgs} args - Arguments to update one DesignRoom.
     * @example
     * // Update one DesignRoom
     * const designRoom = await prisma.designRoom.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DesignRoomUpdateArgs>(args: SelectSubset<T, DesignRoomUpdateArgs<ExtArgs>>): Prisma__DesignRoomClient<$Result.GetResult<Prisma.$DesignRoomPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DesignRooms.
     * @param {DesignRoomDeleteManyArgs} args - Arguments to filter DesignRooms to delete.
     * @example
     * // Delete a few DesignRooms
     * const { count } = await prisma.designRoom.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DesignRoomDeleteManyArgs>(args?: SelectSubset<T, DesignRoomDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DesignRooms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignRoomUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DesignRooms
     * const designRoom = await prisma.designRoom.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DesignRoomUpdateManyArgs>(args: SelectSubset<T, DesignRoomUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DesignRooms and returns the data updated in the database.
     * @param {DesignRoomUpdateManyAndReturnArgs} args - Arguments to update many DesignRooms.
     * @example
     * // Update many DesignRooms
     * const designRoom = await prisma.designRoom.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DesignRooms and only return the `id`
     * const designRoomWithIdOnly = await prisma.designRoom.updateManyAndReturn({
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
    updateManyAndReturn<T extends DesignRoomUpdateManyAndReturnArgs>(args: SelectSubset<T, DesignRoomUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DesignRoomPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DesignRoom.
     * @param {DesignRoomUpsertArgs} args - Arguments to update or create a DesignRoom.
     * @example
     * // Update or create a DesignRoom
     * const designRoom = await prisma.designRoom.upsert({
     *   create: {
     *     // ... data to create a DesignRoom
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DesignRoom we want to update
     *   }
     * })
     */
    upsert<T extends DesignRoomUpsertArgs>(args: SelectSubset<T, DesignRoomUpsertArgs<ExtArgs>>): Prisma__DesignRoomClient<$Result.GetResult<Prisma.$DesignRoomPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DesignRooms.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignRoomCountArgs} args - Arguments to filter DesignRooms to count.
     * @example
     * // Count the number of DesignRooms
     * const count = await prisma.designRoom.count({
     *   where: {
     *     // ... the filter for the DesignRooms we want to count
     *   }
     * })
    **/
    count<T extends DesignRoomCountArgs>(
      args?: Subset<T, DesignRoomCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DesignRoomCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DesignRoom.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignRoomAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DesignRoomAggregateArgs>(args: Subset<T, DesignRoomAggregateArgs>): Prisma.PrismaPromise<GetDesignRoomAggregateType<T>>

    /**
     * Group by DesignRoom.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DesignRoomGroupByArgs} args - Group by arguments.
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
      T extends DesignRoomGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DesignRoomGroupByArgs['orderBy'] }
        : { orderBy?: DesignRoomGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, DesignRoomGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDesignRoomGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DesignRoom model
   */
  readonly fields: DesignRoomFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DesignRoom.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DesignRoomClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends DesignProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DesignProjectDefaultArgs<ExtArgs>>): Prisma__DesignProjectClient<$Result.GetResult<Prisma.$DesignProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    products<T extends DesignRoom$productsArgs<ExtArgs> = {}>(args?: Subset<T, DesignRoom$productsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoomProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the DesignRoom model
   */
  interface DesignRoomFieldRefs {
    readonly id: FieldRef<"DesignRoom", 'String'>
    readonly projectId: FieldRef<"DesignRoom", 'String'>
    readonly roomType: FieldRef<"DesignRoom", 'String'>
    readonly name: FieldRef<"DesignRoom", 'String'>
    readonly widthFt: FieldRef<"DesignRoom", 'Float'>
    readonly lengthFt: FieldRef<"DesignRoom", 'Float'>
    readonly heightFt: FieldRef<"DesignRoom", 'Float'>
    readonly sqft: FieldRef<"DesignRoom", 'Float'>
    readonly originalPhotos: FieldRef<"DesignRoom", 'Json'>
    readonly photoAnalysis: FieldRef<"DesignRoom", 'Json'>
    readonly renderedImages: FieldRef<"DesignRoom", 'Json'>
    readonly selectedRender: FieldRef<"DesignRoom", 'Int'>
    readonly styleNotes: FieldRef<"DesignRoom", 'String'>
    readonly generationStatus: FieldRef<"DesignRoom", 'String'>
    readonly generationError: FieldRef<"DesignRoom", 'String'>
    readonly createdAt: FieldRef<"DesignRoom", 'DateTime'>
    readonly updatedAt: FieldRef<"DesignRoom", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DesignRoom findUnique
   */
  export type DesignRoomFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignRoom
     */
    select?: DesignRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignRoom
     */
    omit?: DesignRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignRoomInclude<ExtArgs> | null
    /**
     * Filter, which DesignRoom to fetch.
     */
    where: DesignRoomWhereUniqueInput
  }

  /**
   * DesignRoom findUniqueOrThrow
   */
  export type DesignRoomFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignRoom
     */
    select?: DesignRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignRoom
     */
    omit?: DesignRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignRoomInclude<ExtArgs> | null
    /**
     * Filter, which DesignRoom to fetch.
     */
    where: DesignRoomWhereUniqueInput
  }

  /**
   * DesignRoom findFirst
   */
  export type DesignRoomFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignRoom
     */
    select?: DesignRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignRoom
     */
    omit?: DesignRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignRoomInclude<ExtArgs> | null
    /**
     * Filter, which DesignRoom to fetch.
     */
    where?: DesignRoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DesignRooms to fetch.
     */
    orderBy?: DesignRoomOrderByWithRelationInput | DesignRoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DesignRooms.
     */
    cursor?: DesignRoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DesignRooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DesignRooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DesignRooms.
     */
    distinct?: DesignRoomScalarFieldEnum | DesignRoomScalarFieldEnum[]
  }

  /**
   * DesignRoom findFirstOrThrow
   */
  export type DesignRoomFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignRoom
     */
    select?: DesignRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignRoom
     */
    omit?: DesignRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignRoomInclude<ExtArgs> | null
    /**
     * Filter, which DesignRoom to fetch.
     */
    where?: DesignRoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DesignRooms to fetch.
     */
    orderBy?: DesignRoomOrderByWithRelationInput | DesignRoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DesignRooms.
     */
    cursor?: DesignRoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DesignRooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DesignRooms.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DesignRooms.
     */
    distinct?: DesignRoomScalarFieldEnum | DesignRoomScalarFieldEnum[]
  }

  /**
   * DesignRoom findMany
   */
  export type DesignRoomFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignRoom
     */
    select?: DesignRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignRoom
     */
    omit?: DesignRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignRoomInclude<ExtArgs> | null
    /**
     * Filter, which DesignRooms to fetch.
     */
    where?: DesignRoomWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DesignRooms to fetch.
     */
    orderBy?: DesignRoomOrderByWithRelationInput | DesignRoomOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DesignRooms.
     */
    cursor?: DesignRoomWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DesignRooms from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DesignRooms.
     */
    skip?: number
    distinct?: DesignRoomScalarFieldEnum | DesignRoomScalarFieldEnum[]
  }

  /**
   * DesignRoom create
   */
  export type DesignRoomCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignRoom
     */
    select?: DesignRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignRoom
     */
    omit?: DesignRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignRoomInclude<ExtArgs> | null
    /**
     * The data needed to create a DesignRoom.
     */
    data: XOR<DesignRoomCreateInput, DesignRoomUncheckedCreateInput>
  }

  /**
   * DesignRoom createMany
   */
  export type DesignRoomCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DesignRooms.
     */
    data: DesignRoomCreateManyInput | DesignRoomCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DesignRoom createManyAndReturn
   */
  export type DesignRoomCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignRoom
     */
    select?: DesignRoomSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DesignRoom
     */
    omit?: DesignRoomOmit<ExtArgs> | null
    /**
     * The data used to create many DesignRooms.
     */
    data: DesignRoomCreateManyInput | DesignRoomCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignRoomIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DesignRoom update
   */
  export type DesignRoomUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignRoom
     */
    select?: DesignRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignRoom
     */
    omit?: DesignRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignRoomInclude<ExtArgs> | null
    /**
     * The data needed to update a DesignRoom.
     */
    data: XOR<DesignRoomUpdateInput, DesignRoomUncheckedUpdateInput>
    /**
     * Choose, which DesignRoom to update.
     */
    where: DesignRoomWhereUniqueInput
  }

  /**
   * DesignRoom updateMany
   */
  export type DesignRoomUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DesignRooms.
     */
    data: XOR<DesignRoomUpdateManyMutationInput, DesignRoomUncheckedUpdateManyInput>
    /**
     * Filter which DesignRooms to update
     */
    where?: DesignRoomWhereInput
    /**
     * Limit how many DesignRooms to update.
     */
    limit?: number
  }

  /**
   * DesignRoom updateManyAndReturn
   */
  export type DesignRoomUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignRoom
     */
    select?: DesignRoomSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DesignRoom
     */
    omit?: DesignRoomOmit<ExtArgs> | null
    /**
     * The data used to update DesignRooms.
     */
    data: XOR<DesignRoomUpdateManyMutationInput, DesignRoomUncheckedUpdateManyInput>
    /**
     * Filter which DesignRooms to update
     */
    where?: DesignRoomWhereInput
    /**
     * Limit how many DesignRooms to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignRoomIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DesignRoom upsert
   */
  export type DesignRoomUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignRoom
     */
    select?: DesignRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignRoom
     */
    omit?: DesignRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignRoomInclude<ExtArgs> | null
    /**
     * The filter to search for the DesignRoom to update in case it exists.
     */
    where: DesignRoomWhereUniqueInput
    /**
     * In case the DesignRoom found by the `where` argument doesn't exist, create a new DesignRoom with this data.
     */
    create: XOR<DesignRoomCreateInput, DesignRoomUncheckedCreateInput>
    /**
     * In case the DesignRoom was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DesignRoomUpdateInput, DesignRoomUncheckedUpdateInput>
  }

  /**
   * DesignRoom delete
   */
  export type DesignRoomDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignRoom
     */
    select?: DesignRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignRoom
     */
    omit?: DesignRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignRoomInclude<ExtArgs> | null
    /**
     * Filter which DesignRoom to delete.
     */
    where: DesignRoomWhereUniqueInput
  }

  /**
   * DesignRoom deleteMany
   */
  export type DesignRoomDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DesignRooms to delete
     */
    where?: DesignRoomWhereInput
    /**
     * Limit how many DesignRooms to delete.
     */
    limit?: number
  }

  /**
   * DesignRoom.products
   */
  export type DesignRoom$productsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomProduct
     */
    select?: RoomProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomProduct
     */
    omit?: RoomProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomProductInclude<ExtArgs> | null
    where?: RoomProductWhereInput
    orderBy?: RoomProductOrderByWithRelationInput | RoomProductOrderByWithRelationInput[]
    cursor?: RoomProductWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RoomProductScalarFieldEnum | RoomProductScalarFieldEnum[]
  }

  /**
   * DesignRoom without action
   */
  export type DesignRoomDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DesignRoom
     */
    select?: DesignRoomSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DesignRoom
     */
    omit?: DesignRoomOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DesignRoomInclude<ExtArgs> | null
  }


  /**
   * Model RoomProduct
   */

  export type AggregateRoomProduct = {
    _count: RoomProductCountAggregateOutputType | null
    _avg: RoomProductAvgAggregateOutputType | null
    _sum: RoomProductSumAggregateOutputType | null
    _min: RoomProductMinAggregateOutputType | null
    _max: RoomProductMaxAggregateOutputType | null
  }

  export type RoomProductAvgAggregateOutputType = {
    price: number | null
    aiConfidence: number | null
  }

  export type RoomProductSumAggregateOutputType = {
    price: number | null
    aiConfidence: number | null
  }

  export type RoomProductMinAggregateOutputType = {
    id: string | null
    roomId: string | null
    name: string | null
    category: string | null
    description: string | null
    imageUrl: string | null
    price: number | null
    retailer: string | null
    productUrl: string | null
    sku: string | null
    aiConfidence: number | null
    matchReason: string | null
    createdAt: Date | null
  }

  export type RoomProductMaxAggregateOutputType = {
    id: string | null
    roomId: string | null
    name: string | null
    category: string | null
    description: string | null
    imageUrl: string | null
    price: number | null
    retailer: string | null
    productUrl: string | null
    sku: string | null
    aiConfidence: number | null
    matchReason: string | null
    createdAt: Date | null
  }

  export type RoomProductCountAggregateOutputType = {
    id: number
    roomId: number
    name: number
    category: number
    description: number
    imageUrl: number
    price: number
    retailer: number
    productUrl: number
    sku: number
    aiConfidence: number
    coordinates: number
    matchReason: number
    alternatives: number
    createdAt: number
    _all: number
  }


  export type RoomProductAvgAggregateInputType = {
    price?: true
    aiConfidence?: true
  }

  export type RoomProductSumAggregateInputType = {
    price?: true
    aiConfidence?: true
  }

  export type RoomProductMinAggregateInputType = {
    id?: true
    roomId?: true
    name?: true
    category?: true
    description?: true
    imageUrl?: true
    price?: true
    retailer?: true
    productUrl?: true
    sku?: true
    aiConfidence?: true
    matchReason?: true
    createdAt?: true
  }

  export type RoomProductMaxAggregateInputType = {
    id?: true
    roomId?: true
    name?: true
    category?: true
    description?: true
    imageUrl?: true
    price?: true
    retailer?: true
    productUrl?: true
    sku?: true
    aiConfidence?: true
    matchReason?: true
    createdAt?: true
  }

  export type RoomProductCountAggregateInputType = {
    id?: true
    roomId?: true
    name?: true
    category?: true
    description?: true
    imageUrl?: true
    price?: true
    retailer?: true
    productUrl?: true
    sku?: true
    aiConfidence?: true
    coordinates?: true
    matchReason?: true
    alternatives?: true
    createdAt?: true
    _all?: true
  }

  export type RoomProductAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RoomProduct to aggregate.
     */
    where?: RoomProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RoomProducts to fetch.
     */
    orderBy?: RoomProductOrderByWithRelationInput | RoomProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RoomProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RoomProducts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RoomProducts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RoomProducts
    **/
    _count?: true | RoomProductCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RoomProductAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RoomProductSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RoomProductMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RoomProductMaxAggregateInputType
  }

  export type GetRoomProductAggregateType<T extends RoomProductAggregateArgs> = {
        [P in keyof T & keyof AggregateRoomProduct]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRoomProduct[P]>
      : GetScalarType<T[P], AggregateRoomProduct[P]>
  }




  export type RoomProductGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RoomProductWhereInput
    orderBy?: RoomProductOrderByWithAggregationInput | RoomProductOrderByWithAggregationInput[]
    by: RoomProductScalarFieldEnum[] | RoomProductScalarFieldEnum
    having?: RoomProductScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RoomProductCountAggregateInputType | true
    _avg?: RoomProductAvgAggregateInputType
    _sum?: RoomProductSumAggregateInputType
    _min?: RoomProductMinAggregateInputType
    _max?: RoomProductMaxAggregateInputType
  }

  export type RoomProductGroupByOutputType = {
    id: string
    roomId: string
    name: string
    category: string
    description: string | null
    imageUrl: string | null
    price: number
    retailer: string
    productUrl: string
    sku: string | null
    aiConfidence: number | null
    coordinates: JsonValue | null
    matchReason: string | null
    alternatives: JsonValue | null
    createdAt: Date
    _count: RoomProductCountAggregateOutputType | null
    _avg: RoomProductAvgAggregateOutputType | null
    _sum: RoomProductSumAggregateOutputType | null
    _min: RoomProductMinAggregateOutputType | null
    _max: RoomProductMaxAggregateOutputType | null
  }

  type GetRoomProductGroupByPayload<T extends RoomProductGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RoomProductGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RoomProductGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RoomProductGroupByOutputType[P]>
            : GetScalarType<T[P], RoomProductGroupByOutputType[P]>
        }
      >
    >


  export type RoomProductSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomId?: boolean
    name?: boolean
    category?: boolean
    description?: boolean
    imageUrl?: boolean
    price?: boolean
    retailer?: boolean
    productUrl?: boolean
    sku?: boolean
    aiConfidence?: boolean
    coordinates?: boolean
    matchReason?: boolean
    alternatives?: boolean
    createdAt?: boolean
    room?: boolean | DesignRoomDefaultArgs<ExtArgs>
    cartItems?: boolean | RoomProduct$cartItemsArgs<ExtArgs>
    _count?: boolean | RoomProductCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["roomProduct"]>

  export type RoomProductSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomId?: boolean
    name?: boolean
    category?: boolean
    description?: boolean
    imageUrl?: boolean
    price?: boolean
    retailer?: boolean
    productUrl?: boolean
    sku?: boolean
    aiConfidence?: boolean
    coordinates?: boolean
    matchReason?: boolean
    alternatives?: boolean
    createdAt?: boolean
    room?: boolean | DesignRoomDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["roomProduct"]>

  export type RoomProductSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roomId?: boolean
    name?: boolean
    category?: boolean
    description?: boolean
    imageUrl?: boolean
    price?: boolean
    retailer?: boolean
    productUrl?: boolean
    sku?: boolean
    aiConfidence?: boolean
    coordinates?: boolean
    matchReason?: boolean
    alternatives?: boolean
    createdAt?: boolean
    room?: boolean | DesignRoomDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["roomProduct"]>

  export type RoomProductSelectScalar = {
    id?: boolean
    roomId?: boolean
    name?: boolean
    category?: boolean
    description?: boolean
    imageUrl?: boolean
    price?: boolean
    retailer?: boolean
    productUrl?: boolean
    sku?: boolean
    aiConfidence?: boolean
    coordinates?: boolean
    matchReason?: boolean
    alternatives?: boolean
    createdAt?: boolean
  }

  export type RoomProductOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "roomId" | "name" | "category" | "description" | "imageUrl" | "price" | "retailer" | "productUrl" | "sku" | "aiConfidence" | "coordinates" | "matchReason" | "alternatives" | "createdAt", ExtArgs["result"]["roomProduct"]>
  export type RoomProductInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    room?: boolean | DesignRoomDefaultArgs<ExtArgs>
    cartItems?: boolean | RoomProduct$cartItemsArgs<ExtArgs>
    _count?: boolean | RoomProductCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RoomProductIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    room?: boolean | DesignRoomDefaultArgs<ExtArgs>
  }
  export type RoomProductIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    room?: boolean | DesignRoomDefaultArgs<ExtArgs>
  }

  export type $RoomProductPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RoomProduct"
    objects: {
      room: Prisma.$DesignRoomPayload<ExtArgs>
      cartItems: Prisma.$ShoppingCartItemPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      roomId: string
      name: string
      category: string
      description: string | null
      imageUrl: string | null
      price: number
      retailer: string
      productUrl: string
      sku: string | null
      aiConfidence: number | null
      coordinates: Prisma.JsonValue | null
      matchReason: string | null
      alternatives: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["roomProduct"]>
    composites: {}
  }

  type RoomProductGetPayload<S extends boolean | null | undefined | RoomProductDefaultArgs> = $Result.GetResult<Prisma.$RoomProductPayload, S>

  type RoomProductCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RoomProductFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RoomProductCountAggregateInputType | true
    }

  export interface RoomProductDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RoomProduct'], meta: { name: 'RoomProduct' } }
    /**
     * Find zero or one RoomProduct that matches the filter.
     * @param {RoomProductFindUniqueArgs} args - Arguments to find a RoomProduct
     * @example
     * // Get one RoomProduct
     * const roomProduct = await prisma.roomProduct.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RoomProductFindUniqueArgs>(args: SelectSubset<T, RoomProductFindUniqueArgs<ExtArgs>>): Prisma__RoomProductClient<$Result.GetResult<Prisma.$RoomProductPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RoomProduct that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RoomProductFindUniqueOrThrowArgs} args - Arguments to find a RoomProduct
     * @example
     * // Get one RoomProduct
     * const roomProduct = await prisma.roomProduct.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RoomProductFindUniqueOrThrowArgs>(args: SelectSubset<T, RoomProductFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RoomProductClient<$Result.GetResult<Prisma.$RoomProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RoomProduct that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomProductFindFirstArgs} args - Arguments to find a RoomProduct
     * @example
     * // Get one RoomProduct
     * const roomProduct = await prisma.roomProduct.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RoomProductFindFirstArgs>(args?: SelectSubset<T, RoomProductFindFirstArgs<ExtArgs>>): Prisma__RoomProductClient<$Result.GetResult<Prisma.$RoomProductPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RoomProduct that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomProductFindFirstOrThrowArgs} args - Arguments to find a RoomProduct
     * @example
     * // Get one RoomProduct
     * const roomProduct = await prisma.roomProduct.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RoomProductFindFirstOrThrowArgs>(args?: SelectSubset<T, RoomProductFindFirstOrThrowArgs<ExtArgs>>): Prisma__RoomProductClient<$Result.GetResult<Prisma.$RoomProductPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RoomProducts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomProductFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RoomProducts
     * const roomProducts = await prisma.roomProduct.findMany()
     * 
     * // Get first 10 RoomProducts
     * const roomProducts = await prisma.roomProduct.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const roomProductWithIdOnly = await prisma.roomProduct.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RoomProductFindManyArgs>(args?: SelectSubset<T, RoomProductFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoomProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RoomProduct.
     * @param {RoomProductCreateArgs} args - Arguments to create a RoomProduct.
     * @example
     * // Create one RoomProduct
     * const RoomProduct = await prisma.roomProduct.create({
     *   data: {
     *     // ... data to create a RoomProduct
     *   }
     * })
     * 
     */
    create<T extends RoomProductCreateArgs>(args: SelectSubset<T, RoomProductCreateArgs<ExtArgs>>): Prisma__RoomProductClient<$Result.GetResult<Prisma.$RoomProductPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RoomProducts.
     * @param {RoomProductCreateManyArgs} args - Arguments to create many RoomProducts.
     * @example
     * // Create many RoomProducts
     * const roomProduct = await prisma.roomProduct.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RoomProductCreateManyArgs>(args?: SelectSubset<T, RoomProductCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RoomProducts and returns the data saved in the database.
     * @param {RoomProductCreateManyAndReturnArgs} args - Arguments to create many RoomProducts.
     * @example
     * // Create many RoomProducts
     * const roomProduct = await prisma.roomProduct.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RoomProducts and only return the `id`
     * const roomProductWithIdOnly = await prisma.roomProduct.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RoomProductCreateManyAndReturnArgs>(args?: SelectSubset<T, RoomProductCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoomProductPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RoomProduct.
     * @param {RoomProductDeleteArgs} args - Arguments to delete one RoomProduct.
     * @example
     * // Delete one RoomProduct
     * const RoomProduct = await prisma.roomProduct.delete({
     *   where: {
     *     // ... filter to delete one RoomProduct
     *   }
     * })
     * 
     */
    delete<T extends RoomProductDeleteArgs>(args: SelectSubset<T, RoomProductDeleteArgs<ExtArgs>>): Prisma__RoomProductClient<$Result.GetResult<Prisma.$RoomProductPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RoomProduct.
     * @param {RoomProductUpdateArgs} args - Arguments to update one RoomProduct.
     * @example
     * // Update one RoomProduct
     * const roomProduct = await prisma.roomProduct.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RoomProductUpdateArgs>(args: SelectSubset<T, RoomProductUpdateArgs<ExtArgs>>): Prisma__RoomProductClient<$Result.GetResult<Prisma.$RoomProductPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RoomProducts.
     * @param {RoomProductDeleteManyArgs} args - Arguments to filter RoomProducts to delete.
     * @example
     * // Delete a few RoomProducts
     * const { count } = await prisma.roomProduct.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RoomProductDeleteManyArgs>(args?: SelectSubset<T, RoomProductDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RoomProducts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomProductUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RoomProducts
     * const roomProduct = await prisma.roomProduct.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RoomProductUpdateManyArgs>(args: SelectSubset<T, RoomProductUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RoomProducts and returns the data updated in the database.
     * @param {RoomProductUpdateManyAndReturnArgs} args - Arguments to update many RoomProducts.
     * @example
     * // Update many RoomProducts
     * const roomProduct = await prisma.roomProduct.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RoomProducts and only return the `id`
     * const roomProductWithIdOnly = await prisma.roomProduct.updateManyAndReturn({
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
    updateManyAndReturn<T extends RoomProductUpdateManyAndReturnArgs>(args: SelectSubset<T, RoomProductUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RoomProductPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RoomProduct.
     * @param {RoomProductUpsertArgs} args - Arguments to update or create a RoomProduct.
     * @example
     * // Update or create a RoomProduct
     * const roomProduct = await prisma.roomProduct.upsert({
     *   create: {
     *     // ... data to create a RoomProduct
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RoomProduct we want to update
     *   }
     * })
     */
    upsert<T extends RoomProductUpsertArgs>(args: SelectSubset<T, RoomProductUpsertArgs<ExtArgs>>): Prisma__RoomProductClient<$Result.GetResult<Prisma.$RoomProductPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RoomProducts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomProductCountArgs} args - Arguments to filter RoomProducts to count.
     * @example
     * // Count the number of RoomProducts
     * const count = await prisma.roomProduct.count({
     *   where: {
     *     // ... the filter for the RoomProducts we want to count
     *   }
     * })
    **/
    count<T extends RoomProductCountArgs>(
      args?: Subset<T, RoomProductCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RoomProductCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RoomProduct.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomProductAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RoomProductAggregateArgs>(args: Subset<T, RoomProductAggregateArgs>): Prisma.PrismaPromise<GetRoomProductAggregateType<T>>

    /**
     * Group by RoomProduct.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoomProductGroupByArgs} args - Group by arguments.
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
      T extends RoomProductGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RoomProductGroupByArgs['orderBy'] }
        : { orderBy?: RoomProductGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, RoomProductGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRoomProductGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RoomProduct model
   */
  readonly fields: RoomProductFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RoomProduct.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RoomProductClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    room<T extends DesignRoomDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DesignRoomDefaultArgs<ExtArgs>>): Prisma__DesignRoomClient<$Result.GetResult<Prisma.$DesignRoomPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    cartItems<T extends RoomProduct$cartItemsArgs<ExtArgs> = {}>(args?: Subset<T, RoomProduct$cartItemsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShoppingCartItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the RoomProduct model
   */
  interface RoomProductFieldRefs {
    readonly id: FieldRef<"RoomProduct", 'String'>
    readonly roomId: FieldRef<"RoomProduct", 'String'>
    readonly name: FieldRef<"RoomProduct", 'String'>
    readonly category: FieldRef<"RoomProduct", 'String'>
    readonly description: FieldRef<"RoomProduct", 'String'>
    readonly imageUrl: FieldRef<"RoomProduct", 'String'>
    readonly price: FieldRef<"RoomProduct", 'Float'>
    readonly retailer: FieldRef<"RoomProduct", 'String'>
    readonly productUrl: FieldRef<"RoomProduct", 'String'>
    readonly sku: FieldRef<"RoomProduct", 'String'>
    readonly aiConfidence: FieldRef<"RoomProduct", 'Float'>
    readonly coordinates: FieldRef<"RoomProduct", 'Json'>
    readonly matchReason: FieldRef<"RoomProduct", 'String'>
    readonly alternatives: FieldRef<"RoomProduct", 'Json'>
    readonly createdAt: FieldRef<"RoomProduct", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RoomProduct findUnique
   */
  export type RoomProductFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomProduct
     */
    select?: RoomProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomProduct
     */
    omit?: RoomProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomProductInclude<ExtArgs> | null
    /**
     * Filter, which RoomProduct to fetch.
     */
    where: RoomProductWhereUniqueInput
  }

  /**
   * RoomProduct findUniqueOrThrow
   */
  export type RoomProductFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomProduct
     */
    select?: RoomProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomProduct
     */
    omit?: RoomProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomProductInclude<ExtArgs> | null
    /**
     * Filter, which RoomProduct to fetch.
     */
    where: RoomProductWhereUniqueInput
  }

  /**
   * RoomProduct findFirst
   */
  export type RoomProductFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomProduct
     */
    select?: RoomProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomProduct
     */
    omit?: RoomProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomProductInclude<ExtArgs> | null
    /**
     * Filter, which RoomProduct to fetch.
     */
    where?: RoomProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RoomProducts to fetch.
     */
    orderBy?: RoomProductOrderByWithRelationInput | RoomProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RoomProducts.
     */
    cursor?: RoomProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RoomProducts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RoomProducts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RoomProducts.
     */
    distinct?: RoomProductScalarFieldEnum | RoomProductScalarFieldEnum[]
  }

  /**
   * RoomProduct findFirstOrThrow
   */
  export type RoomProductFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomProduct
     */
    select?: RoomProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomProduct
     */
    omit?: RoomProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomProductInclude<ExtArgs> | null
    /**
     * Filter, which RoomProduct to fetch.
     */
    where?: RoomProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RoomProducts to fetch.
     */
    orderBy?: RoomProductOrderByWithRelationInput | RoomProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RoomProducts.
     */
    cursor?: RoomProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RoomProducts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RoomProducts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RoomProducts.
     */
    distinct?: RoomProductScalarFieldEnum | RoomProductScalarFieldEnum[]
  }

  /**
   * RoomProduct findMany
   */
  export type RoomProductFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomProduct
     */
    select?: RoomProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomProduct
     */
    omit?: RoomProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomProductInclude<ExtArgs> | null
    /**
     * Filter, which RoomProducts to fetch.
     */
    where?: RoomProductWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RoomProducts to fetch.
     */
    orderBy?: RoomProductOrderByWithRelationInput | RoomProductOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RoomProducts.
     */
    cursor?: RoomProductWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RoomProducts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RoomProducts.
     */
    skip?: number
    distinct?: RoomProductScalarFieldEnum | RoomProductScalarFieldEnum[]
  }

  /**
   * RoomProduct create
   */
  export type RoomProductCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomProduct
     */
    select?: RoomProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomProduct
     */
    omit?: RoomProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomProductInclude<ExtArgs> | null
    /**
     * The data needed to create a RoomProduct.
     */
    data: XOR<RoomProductCreateInput, RoomProductUncheckedCreateInput>
  }

  /**
   * RoomProduct createMany
   */
  export type RoomProductCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RoomProducts.
     */
    data: RoomProductCreateManyInput | RoomProductCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RoomProduct createManyAndReturn
   */
  export type RoomProductCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomProduct
     */
    select?: RoomProductSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RoomProduct
     */
    omit?: RoomProductOmit<ExtArgs> | null
    /**
     * The data used to create many RoomProducts.
     */
    data: RoomProductCreateManyInput | RoomProductCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomProductIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RoomProduct update
   */
  export type RoomProductUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomProduct
     */
    select?: RoomProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomProduct
     */
    omit?: RoomProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomProductInclude<ExtArgs> | null
    /**
     * The data needed to update a RoomProduct.
     */
    data: XOR<RoomProductUpdateInput, RoomProductUncheckedUpdateInput>
    /**
     * Choose, which RoomProduct to update.
     */
    where: RoomProductWhereUniqueInput
  }

  /**
   * RoomProduct updateMany
   */
  export type RoomProductUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RoomProducts.
     */
    data: XOR<RoomProductUpdateManyMutationInput, RoomProductUncheckedUpdateManyInput>
    /**
     * Filter which RoomProducts to update
     */
    where?: RoomProductWhereInput
    /**
     * Limit how many RoomProducts to update.
     */
    limit?: number
  }

  /**
   * RoomProduct updateManyAndReturn
   */
  export type RoomProductUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomProduct
     */
    select?: RoomProductSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RoomProduct
     */
    omit?: RoomProductOmit<ExtArgs> | null
    /**
     * The data used to update RoomProducts.
     */
    data: XOR<RoomProductUpdateManyMutationInput, RoomProductUncheckedUpdateManyInput>
    /**
     * Filter which RoomProducts to update
     */
    where?: RoomProductWhereInput
    /**
     * Limit how many RoomProducts to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomProductIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * RoomProduct upsert
   */
  export type RoomProductUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomProduct
     */
    select?: RoomProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomProduct
     */
    omit?: RoomProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomProductInclude<ExtArgs> | null
    /**
     * The filter to search for the RoomProduct to update in case it exists.
     */
    where: RoomProductWhereUniqueInput
    /**
     * In case the RoomProduct found by the `where` argument doesn't exist, create a new RoomProduct with this data.
     */
    create: XOR<RoomProductCreateInput, RoomProductUncheckedCreateInput>
    /**
     * In case the RoomProduct was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RoomProductUpdateInput, RoomProductUncheckedUpdateInput>
  }

  /**
   * RoomProduct delete
   */
  export type RoomProductDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomProduct
     */
    select?: RoomProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomProduct
     */
    omit?: RoomProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomProductInclude<ExtArgs> | null
    /**
     * Filter which RoomProduct to delete.
     */
    where: RoomProductWhereUniqueInput
  }

  /**
   * RoomProduct deleteMany
   */
  export type RoomProductDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RoomProducts to delete
     */
    where?: RoomProductWhereInput
    /**
     * Limit how many RoomProducts to delete.
     */
    limit?: number
  }

  /**
   * RoomProduct.cartItems
   */
  export type RoomProduct$cartItemsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShoppingCartItem
     */
    select?: ShoppingCartItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShoppingCartItem
     */
    omit?: ShoppingCartItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShoppingCartItemInclude<ExtArgs> | null
    where?: ShoppingCartItemWhereInput
    orderBy?: ShoppingCartItemOrderByWithRelationInput | ShoppingCartItemOrderByWithRelationInput[]
    cursor?: ShoppingCartItemWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ShoppingCartItemScalarFieldEnum | ShoppingCartItemScalarFieldEnum[]
  }

  /**
   * RoomProduct without action
   */
  export type RoomProductDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoomProduct
     */
    select?: RoomProductSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RoomProduct
     */
    omit?: RoomProductOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoomProductInclude<ExtArgs> | null
  }


  /**
   * Model ShoppingCartItem
   */

  export type AggregateShoppingCartItem = {
    _count: ShoppingCartItemCountAggregateOutputType | null
    _avg: ShoppingCartItemAvgAggregateOutputType | null
    _sum: ShoppingCartItemSumAggregateOutputType | null
    _min: ShoppingCartItemMinAggregateOutputType | null
    _max: ShoppingCartItemMaxAggregateOutputType | null
  }

  export type ShoppingCartItemAvgAggregateOutputType = {
    quantity: number | null
  }

  export type ShoppingCartItemSumAggregateOutputType = {
    quantity: number | null
  }

  export type ShoppingCartItemMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    productId: string | null
    quantity: number | null
    notes: string | null
    createdAt: Date | null
  }

  export type ShoppingCartItemMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    productId: string | null
    quantity: number | null
    notes: string | null
    createdAt: Date | null
  }

  export type ShoppingCartItemCountAggregateOutputType = {
    id: number
    projectId: number
    productId: number
    quantity: number
    notes: number
    createdAt: number
    _all: number
  }


  export type ShoppingCartItemAvgAggregateInputType = {
    quantity?: true
  }

  export type ShoppingCartItemSumAggregateInputType = {
    quantity?: true
  }

  export type ShoppingCartItemMinAggregateInputType = {
    id?: true
    projectId?: true
    productId?: true
    quantity?: true
    notes?: true
    createdAt?: true
  }

  export type ShoppingCartItemMaxAggregateInputType = {
    id?: true
    projectId?: true
    productId?: true
    quantity?: true
    notes?: true
    createdAt?: true
  }

  export type ShoppingCartItemCountAggregateInputType = {
    id?: true
    projectId?: true
    productId?: true
    quantity?: true
    notes?: true
    createdAt?: true
    _all?: true
  }

  export type ShoppingCartItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ShoppingCartItem to aggregate.
     */
    where?: ShoppingCartItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShoppingCartItems to fetch.
     */
    orderBy?: ShoppingCartItemOrderByWithRelationInput | ShoppingCartItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ShoppingCartItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShoppingCartItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShoppingCartItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ShoppingCartItems
    **/
    _count?: true | ShoppingCartItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ShoppingCartItemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ShoppingCartItemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ShoppingCartItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ShoppingCartItemMaxAggregateInputType
  }

  export type GetShoppingCartItemAggregateType<T extends ShoppingCartItemAggregateArgs> = {
        [P in keyof T & keyof AggregateShoppingCartItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateShoppingCartItem[P]>
      : GetScalarType<T[P], AggregateShoppingCartItem[P]>
  }




  export type ShoppingCartItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ShoppingCartItemWhereInput
    orderBy?: ShoppingCartItemOrderByWithAggregationInput | ShoppingCartItemOrderByWithAggregationInput[]
    by: ShoppingCartItemScalarFieldEnum[] | ShoppingCartItemScalarFieldEnum
    having?: ShoppingCartItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ShoppingCartItemCountAggregateInputType | true
    _avg?: ShoppingCartItemAvgAggregateInputType
    _sum?: ShoppingCartItemSumAggregateInputType
    _min?: ShoppingCartItemMinAggregateInputType
    _max?: ShoppingCartItemMaxAggregateInputType
  }

  export type ShoppingCartItemGroupByOutputType = {
    id: string
    projectId: string
    productId: string
    quantity: number
    notes: string | null
    createdAt: Date
    _count: ShoppingCartItemCountAggregateOutputType | null
    _avg: ShoppingCartItemAvgAggregateOutputType | null
    _sum: ShoppingCartItemSumAggregateOutputType | null
    _min: ShoppingCartItemMinAggregateOutputType | null
    _max: ShoppingCartItemMaxAggregateOutputType | null
  }

  type GetShoppingCartItemGroupByPayload<T extends ShoppingCartItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ShoppingCartItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ShoppingCartItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ShoppingCartItemGroupByOutputType[P]>
            : GetScalarType<T[P], ShoppingCartItemGroupByOutputType[P]>
        }
      >
    >


  export type ShoppingCartItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    productId?: boolean
    quantity?: boolean
    notes?: boolean
    createdAt?: boolean
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
    product?: boolean | RoomProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shoppingCartItem"]>

  export type ShoppingCartItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    productId?: boolean
    quantity?: boolean
    notes?: boolean
    createdAt?: boolean
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
    product?: boolean | RoomProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shoppingCartItem"]>

  export type ShoppingCartItemSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    productId?: boolean
    quantity?: boolean
    notes?: boolean
    createdAt?: boolean
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
    product?: boolean | RoomProductDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["shoppingCartItem"]>

  export type ShoppingCartItemSelectScalar = {
    id?: boolean
    projectId?: boolean
    productId?: boolean
    quantity?: boolean
    notes?: boolean
    createdAt?: boolean
  }

  export type ShoppingCartItemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "productId" | "quantity" | "notes" | "createdAt", ExtArgs["result"]["shoppingCartItem"]>
  export type ShoppingCartItemInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
    product?: boolean | RoomProductDefaultArgs<ExtArgs>
  }
  export type ShoppingCartItemIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
    product?: boolean | RoomProductDefaultArgs<ExtArgs>
  }
  export type ShoppingCartItemIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
    product?: boolean | RoomProductDefaultArgs<ExtArgs>
  }

  export type $ShoppingCartItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ShoppingCartItem"
    objects: {
      project: Prisma.$DesignProjectPayload<ExtArgs>
      product: Prisma.$RoomProductPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      productId: string
      quantity: number
      notes: string | null
      createdAt: Date
    }, ExtArgs["result"]["shoppingCartItem"]>
    composites: {}
  }

  type ShoppingCartItemGetPayload<S extends boolean | null | undefined | ShoppingCartItemDefaultArgs> = $Result.GetResult<Prisma.$ShoppingCartItemPayload, S>

  type ShoppingCartItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ShoppingCartItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ShoppingCartItemCountAggregateInputType | true
    }

  export interface ShoppingCartItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ShoppingCartItem'], meta: { name: 'ShoppingCartItem' } }
    /**
     * Find zero or one ShoppingCartItem that matches the filter.
     * @param {ShoppingCartItemFindUniqueArgs} args - Arguments to find a ShoppingCartItem
     * @example
     * // Get one ShoppingCartItem
     * const shoppingCartItem = await prisma.shoppingCartItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ShoppingCartItemFindUniqueArgs>(args: SelectSubset<T, ShoppingCartItemFindUniqueArgs<ExtArgs>>): Prisma__ShoppingCartItemClient<$Result.GetResult<Prisma.$ShoppingCartItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ShoppingCartItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ShoppingCartItemFindUniqueOrThrowArgs} args - Arguments to find a ShoppingCartItem
     * @example
     * // Get one ShoppingCartItem
     * const shoppingCartItem = await prisma.shoppingCartItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ShoppingCartItemFindUniqueOrThrowArgs>(args: SelectSubset<T, ShoppingCartItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ShoppingCartItemClient<$Result.GetResult<Prisma.$ShoppingCartItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ShoppingCartItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShoppingCartItemFindFirstArgs} args - Arguments to find a ShoppingCartItem
     * @example
     * // Get one ShoppingCartItem
     * const shoppingCartItem = await prisma.shoppingCartItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ShoppingCartItemFindFirstArgs>(args?: SelectSubset<T, ShoppingCartItemFindFirstArgs<ExtArgs>>): Prisma__ShoppingCartItemClient<$Result.GetResult<Prisma.$ShoppingCartItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ShoppingCartItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShoppingCartItemFindFirstOrThrowArgs} args - Arguments to find a ShoppingCartItem
     * @example
     * // Get one ShoppingCartItem
     * const shoppingCartItem = await prisma.shoppingCartItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ShoppingCartItemFindFirstOrThrowArgs>(args?: SelectSubset<T, ShoppingCartItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__ShoppingCartItemClient<$Result.GetResult<Prisma.$ShoppingCartItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ShoppingCartItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShoppingCartItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ShoppingCartItems
     * const shoppingCartItems = await prisma.shoppingCartItem.findMany()
     * 
     * // Get first 10 ShoppingCartItems
     * const shoppingCartItems = await prisma.shoppingCartItem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const shoppingCartItemWithIdOnly = await prisma.shoppingCartItem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ShoppingCartItemFindManyArgs>(args?: SelectSubset<T, ShoppingCartItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShoppingCartItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ShoppingCartItem.
     * @param {ShoppingCartItemCreateArgs} args - Arguments to create a ShoppingCartItem.
     * @example
     * // Create one ShoppingCartItem
     * const ShoppingCartItem = await prisma.shoppingCartItem.create({
     *   data: {
     *     // ... data to create a ShoppingCartItem
     *   }
     * })
     * 
     */
    create<T extends ShoppingCartItemCreateArgs>(args: SelectSubset<T, ShoppingCartItemCreateArgs<ExtArgs>>): Prisma__ShoppingCartItemClient<$Result.GetResult<Prisma.$ShoppingCartItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ShoppingCartItems.
     * @param {ShoppingCartItemCreateManyArgs} args - Arguments to create many ShoppingCartItems.
     * @example
     * // Create many ShoppingCartItems
     * const shoppingCartItem = await prisma.shoppingCartItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ShoppingCartItemCreateManyArgs>(args?: SelectSubset<T, ShoppingCartItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ShoppingCartItems and returns the data saved in the database.
     * @param {ShoppingCartItemCreateManyAndReturnArgs} args - Arguments to create many ShoppingCartItems.
     * @example
     * // Create many ShoppingCartItems
     * const shoppingCartItem = await prisma.shoppingCartItem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ShoppingCartItems and only return the `id`
     * const shoppingCartItemWithIdOnly = await prisma.shoppingCartItem.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ShoppingCartItemCreateManyAndReturnArgs>(args?: SelectSubset<T, ShoppingCartItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShoppingCartItemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ShoppingCartItem.
     * @param {ShoppingCartItemDeleteArgs} args - Arguments to delete one ShoppingCartItem.
     * @example
     * // Delete one ShoppingCartItem
     * const ShoppingCartItem = await prisma.shoppingCartItem.delete({
     *   where: {
     *     // ... filter to delete one ShoppingCartItem
     *   }
     * })
     * 
     */
    delete<T extends ShoppingCartItemDeleteArgs>(args: SelectSubset<T, ShoppingCartItemDeleteArgs<ExtArgs>>): Prisma__ShoppingCartItemClient<$Result.GetResult<Prisma.$ShoppingCartItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ShoppingCartItem.
     * @param {ShoppingCartItemUpdateArgs} args - Arguments to update one ShoppingCartItem.
     * @example
     * // Update one ShoppingCartItem
     * const shoppingCartItem = await prisma.shoppingCartItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ShoppingCartItemUpdateArgs>(args: SelectSubset<T, ShoppingCartItemUpdateArgs<ExtArgs>>): Prisma__ShoppingCartItemClient<$Result.GetResult<Prisma.$ShoppingCartItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ShoppingCartItems.
     * @param {ShoppingCartItemDeleteManyArgs} args - Arguments to filter ShoppingCartItems to delete.
     * @example
     * // Delete a few ShoppingCartItems
     * const { count } = await prisma.shoppingCartItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ShoppingCartItemDeleteManyArgs>(args?: SelectSubset<T, ShoppingCartItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ShoppingCartItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShoppingCartItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ShoppingCartItems
     * const shoppingCartItem = await prisma.shoppingCartItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ShoppingCartItemUpdateManyArgs>(args: SelectSubset<T, ShoppingCartItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ShoppingCartItems and returns the data updated in the database.
     * @param {ShoppingCartItemUpdateManyAndReturnArgs} args - Arguments to update many ShoppingCartItems.
     * @example
     * // Update many ShoppingCartItems
     * const shoppingCartItem = await prisma.shoppingCartItem.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ShoppingCartItems and only return the `id`
     * const shoppingCartItemWithIdOnly = await prisma.shoppingCartItem.updateManyAndReturn({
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
    updateManyAndReturn<T extends ShoppingCartItemUpdateManyAndReturnArgs>(args: SelectSubset<T, ShoppingCartItemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ShoppingCartItemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ShoppingCartItem.
     * @param {ShoppingCartItemUpsertArgs} args - Arguments to update or create a ShoppingCartItem.
     * @example
     * // Update or create a ShoppingCartItem
     * const shoppingCartItem = await prisma.shoppingCartItem.upsert({
     *   create: {
     *     // ... data to create a ShoppingCartItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ShoppingCartItem we want to update
     *   }
     * })
     */
    upsert<T extends ShoppingCartItemUpsertArgs>(args: SelectSubset<T, ShoppingCartItemUpsertArgs<ExtArgs>>): Prisma__ShoppingCartItemClient<$Result.GetResult<Prisma.$ShoppingCartItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ShoppingCartItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShoppingCartItemCountArgs} args - Arguments to filter ShoppingCartItems to count.
     * @example
     * // Count the number of ShoppingCartItems
     * const count = await prisma.shoppingCartItem.count({
     *   where: {
     *     // ... the filter for the ShoppingCartItems we want to count
     *   }
     * })
    **/
    count<T extends ShoppingCartItemCountArgs>(
      args?: Subset<T, ShoppingCartItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ShoppingCartItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ShoppingCartItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShoppingCartItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ShoppingCartItemAggregateArgs>(args: Subset<T, ShoppingCartItemAggregateArgs>): Prisma.PrismaPromise<GetShoppingCartItemAggregateType<T>>

    /**
     * Group by ShoppingCartItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ShoppingCartItemGroupByArgs} args - Group by arguments.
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
      T extends ShoppingCartItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ShoppingCartItemGroupByArgs['orderBy'] }
        : { orderBy?: ShoppingCartItemGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, ShoppingCartItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetShoppingCartItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ShoppingCartItem model
   */
  readonly fields: ShoppingCartItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ShoppingCartItem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ShoppingCartItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends DesignProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DesignProjectDefaultArgs<ExtArgs>>): Prisma__DesignProjectClient<$Result.GetResult<Prisma.$DesignProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    product<T extends RoomProductDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RoomProductDefaultArgs<ExtArgs>>): Prisma__RoomProductClient<$Result.GetResult<Prisma.$RoomProductPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the ShoppingCartItem model
   */
  interface ShoppingCartItemFieldRefs {
    readonly id: FieldRef<"ShoppingCartItem", 'String'>
    readonly projectId: FieldRef<"ShoppingCartItem", 'String'>
    readonly productId: FieldRef<"ShoppingCartItem", 'String'>
    readonly quantity: FieldRef<"ShoppingCartItem", 'Int'>
    readonly notes: FieldRef<"ShoppingCartItem", 'String'>
    readonly createdAt: FieldRef<"ShoppingCartItem", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ShoppingCartItem findUnique
   */
  export type ShoppingCartItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShoppingCartItem
     */
    select?: ShoppingCartItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShoppingCartItem
     */
    omit?: ShoppingCartItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShoppingCartItemInclude<ExtArgs> | null
    /**
     * Filter, which ShoppingCartItem to fetch.
     */
    where: ShoppingCartItemWhereUniqueInput
  }

  /**
   * ShoppingCartItem findUniqueOrThrow
   */
  export type ShoppingCartItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShoppingCartItem
     */
    select?: ShoppingCartItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShoppingCartItem
     */
    omit?: ShoppingCartItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShoppingCartItemInclude<ExtArgs> | null
    /**
     * Filter, which ShoppingCartItem to fetch.
     */
    where: ShoppingCartItemWhereUniqueInput
  }

  /**
   * ShoppingCartItem findFirst
   */
  export type ShoppingCartItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShoppingCartItem
     */
    select?: ShoppingCartItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShoppingCartItem
     */
    omit?: ShoppingCartItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShoppingCartItemInclude<ExtArgs> | null
    /**
     * Filter, which ShoppingCartItem to fetch.
     */
    where?: ShoppingCartItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShoppingCartItems to fetch.
     */
    orderBy?: ShoppingCartItemOrderByWithRelationInput | ShoppingCartItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ShoppingCartItems.
     */
    cursor?: ShoppingCartItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShoppingCartItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShoppingCartItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ShoppingCartItems.
     */
    distinct?: ShoppingCartItemScalarFieldEnum | ShoppingCartItemScalarFieldEnum[]
  }

  /**
   * ShoppingCartItem findFirstOrThrow
   */
  export type ShoppingCartItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShoppingCartItem
     */
    select?: ShoppingCartItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShoppingCartItem
     */
    omit?: ShoppingCartItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShoppingCartItemInclude<ExtArgs> | null
    /**
     * Filter, which ShoppingCartItem to fetch.
     */
    where?: ShoppingCartItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShoppingCartItems to fetch.
     */
    orderBy?: ShoppingCartItemOrderByWithRelationInput | ShoppingCartItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ShoppingCartItems.
     */
    cursor?: ShoppingCartItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShoppingCartItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShoppingCartItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ShoppingCartItems.
     */
    distinct?: ShoppingCartItemScalarFieldEnum | ShoppingCartItemScalarFieldEnum[]
  }

  /**
   * ShoppingCartItem findMany
   */
  export type ShoppingCartItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShoppingCartItem
     */
    select?: ShoppingCartItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShoppingCartItem
     */
    omit?: ShoppingCartItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShoppingCartItemInclude<ExtArgs> | null
    /**
     * Filter, which ShoppingCartItems to fetch.
     */
    where?: ShoppingCartItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ShoppingCartItems to fetch.
     */
    orderBy?: ShoppingCartItemOrderByWithRelationInput | ShoppingCartItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ShoppingCartItems.
     */
    cursor?: ShoppingCartItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ShoppingCartItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ShoppingCartItems.
     */
    skip?: number
    distinct?: ShoppingCartItemScalarFieldEnum | ShoppingCartItemScalarFieldEnum[]
  }

  /**
   * ShoppingCartItem create
   */
  export type ShoppingCartItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShoppingCartItem
     */
    select?: ShoppingCartItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShoppingCartItem
     */
    omit?: ShoppingCartItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShoppingCartItemInclude<ExtArgs> | null
    /**
     * The data needed to create a ShoppingCartItem.
     */
    data: XOR<ShoppingCartItemCreateInput, ShoppingCartItemUncheckedCreateInput>
  }

  /**
   * ShoppingCartItem createMany
   */
  export type ShoppingCartItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ShoppingCartItems.
     */
    data: ShoppingCartItemCreateManyInput | ShoppingCartItemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ShoppingCartItem createManyAndReturn
   */
  export type ShoppingCartItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShoppingCartItem
     */
    select?: ShoppingCartItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ShoppingCartItem
     */
    omit?: ShoppingCartItemOmit<ExtArgs> | null
    /**
     * The data used to create many ShoppingCartItems.
     */
    data: ShoppingCartItemCreateManyInput | ShoppingCartItemCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShoppingCartItemIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ShoppingCartItem update
   */
  export type ShoppingCartItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShoppingCartItem
     */
    select?: ShoppingCartItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShoppingCartItem
     */
    omit?: ShoppingCartItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShoppingCartItemInclude<ExtArgs> | null
    /**
     * The data needed to update a ShoppingCartItem.
     */
    data: XOR<ShoppingCartItemUpdateInput, ShoppingCartItemUncheckedUpdateInput>
    /**
     * Choose, which ShoppingCartItem to update.
     */
    where: ShoppingCartItemWhereUniqueInput
  }

  /**
   * ShoppingCartItem updateMany
   */
  export type ShoppingCartItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ShoppingCartItems.
     */
    data: XOR<ShoppingCartItemUpdateManyMutationInput, ShoppingCartItemUncheckedUpdateManyInput>
    /**
     * Filter which ShoppingCartItems to update
     */
    where?: ShoppingCartItemWhereInput
    /**
     * Limit how many ShoppingCartItems to update.
     */
    limit?: number
  }

  /**
   * ShoppingCartItem updateManyAndReturn
   */
  export type ShoppingCartItemUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShoppingCartItem
     */
    select?: ShoppingCartItemSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ShoppingCartItem
     */
    omit?: ShoppingCartItemOmit<ExtArgs> | null
    /**
     * The data used to update ShoppingCartItems.
     */
    data: XOR<ShoppingCartItemUpdateManyMutationInput, ShoppingCartItemUncheckedUpdateManyInput>
    /**
     * Filter which ShoppingCartItems to update
     */
    where?: ShoppingCartItemWhereInput
    /**
     * Limit how many ShoppingCartItems to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShoppingCartItemIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ShoppingCartItem upsert
   */
  export type ShoppingCartItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShoppingCartItem
     */
    select?: ShoppingCartItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShoppingCartItem
     */
    omit?: ShoppingCartItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShoppingCartItemInclude<ExtArgs> | null
    /**
     * The filter to search for the ShoppingCartItem to update in case it exists.
     */
    where: ShoppingCartItemWhereUniqueInput
    /**
     * In case the ShoppingCartItem found by the `where` argument doesn't exist, create a new ShoppingCartItem with this data.
     */
    create: XOR<ShoppingCartItemCreateInput, ShoppingCartItemUncheckedCreateInput>
    /**
     * In case the ShoppingCartItem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ShoppingCartItemUpdateInput, ShoppingCartItemUncheckedUpdateInput>
  }

  /**
   * ShoppingCartItem delete
   */
  export type ShoppingCartItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShoppingCartItem
     */
    select?: ShoppingCartItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShoppingCartItem
     */
    omit?: ShoppingCartItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShoppingCartItemInclude<ExtArgs> | null
    /**
     * Filter which ShoppingCartItem to delete.
     */
    where: ShoppingCartItemWhereUniqueInput
  }

  /**
   * ShoppingCartItem deleteMany
   */
  export type ShoppingCartItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ShoppingCartItems to delete
     */
    where?: ShoppingCartItemWhereInput
    /**
     * Limit how many ShoppingCartItems to delete.
     */
    limit?: number
  }

  /**
   * ShoppingCartItem without action
   */
  export type ShoppingCartItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ShoppingCartItem
     */
    select?: ShoppingCartItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ShoppingCartItem
     */
    omit?: ShoppingCartItemOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ShoppingCartItemInclude<ExtArgs> | null
  }


  /**
   * Model FinishSchedule
   */

  export type AggregateFinishSchedule = {
    _count: FinishScheduleCountAggregateOutputType | null
    _min: FinishScheduleMinAggregateOutputType | null
    _max: FinishScheduleMaxAggregateOutputType | null
  }

  export type FinishScheduleMinAggregateOutputType = {
    id: string | null
    projectId: string | null
    metalFinish: string | null
    styleGuide: string | null
    generatedPdfUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FinishScheduleMaxAggregateOutputType = {
    id: string | null
    projectId: string | null
    metalFinish: string | null
    styleGuide: string | null
    generatedPdfUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type FinishScheduleCountAggregateOutputType = {
    id: number
    projectId: number
    paintSpecs: number
    flooringSpecs: number
    fixtureSpecs: number
    metalFinish: number
    styleGuide: number
    generatedPdfUrl: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type FinishScheduleMinAggregateInputType = {
    id?: true
    projectId?: true
    metalFinish?: true
    styleGuide?: true
    generatedPdfUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FinishScheduleMaxAggregateInputType = {
    id?: true
    projectId?: true
    metalFinish?: true
    styleGuide?: true
    generatedPdfUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type FinishScheduleCountAggregateInputType = {
    id?: true
    projectId?: true
    paintSpecs?: true
    flooringSpecs?: true
    fixtureSpecs?: true
    metalFinish?: true
    styleGuide?: true
    generatedPdfUrl?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type FinishScheduleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FinishSchedule to aggregate.
     */
    where?: FinishScheduleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FinishSchedules to fetch.
     */
    orderBy?: FinishScheduleOrderByWithRelationInput | FinishScheduleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FinishScheduleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FinishSchedules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FinishSchedules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FinishSchedules
    **/
    _count?: true | FinishScheduleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FinishScheduleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FinishScheduleMaxAggregateInputType
  }

  export type GetFinishScheduleAggregateType<T extends FinishScheduleAggregateArgs> = {
        [P in keyof T & keyof AggregateFinishSchedule]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFinishSchedule[P]>
      : GetScalarType<T[P], AggregateFinishSchedule[P]>
  }




  export type FinishScheduleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FinishScheduleWhereInput
    orderBy?: FinishScheduleOrderByWithAggregationInput | FinishScheduleOrderByWithAggregationInput[]
    by: FinishScheduleScalarFieldEnum[] | FinishScheduleScalarFieldEnum
    having?: FinishScheduleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FinishScheduleCountAggregateInputType | true
    _min?: FinishScheduleMinAggregateInputType
    _max?: FinishScheduleMaxAggregateInputType
  }

  export type FinishScheduleGroupByOutputType = {
    id: string
    projectId: string
    paintSpecs: JsonValue
    flooringSpecs: JsonValue
    fixtureSpecs: JsonValue
    metalFinish: string
    styleGuide: string | null
    generatedPdfUrl: string | null
    createdAt: Date
    updatedAt: Date
    _count: FinishScheduleCountAggregateOutputType | null
    _min: FinishScheduleMinAggregateOutputType | null
    _max: FinishScheduleMaxAggregateOutputType | null
  }

  type GetFinishScheduleGroupByPayload<T extends FinishScheduleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FinishScheduleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FinishScheduleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FinishScheduleGroupByOutputType[P]>
            : GetScalarType<T[P], FinishScheduleGroupByOutputType[P]>
        }
      >
    >


  export type FinishScheduleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    paintSpecs?: boolean
    flooringSpecs?: boolean
    fixtureSpecs?: boolean
    metalFinish?: boolean
    styleGuide?: boolean
    generatedPdfUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["finishSchedule"]>

  export type FinishScheduleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    paintSpecs?: boolean
    flooringSpecs?: boolean
    fixtureSpecs?: boolean
    metalFinish?: boolean
    styleGuide?: boolean
    generatedPdfUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["finishSchedule"]>

  export type FinishScheduleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    projectId?: boolean
    paintSpecs?: boolean
    flooringSpecs?: boolean
    fixtureSpecs?: boolean
    metalFinish?: boolean
    styleGuide?: boolean
    generatedPdfUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["finishSchedule"]>

  export type FinishScheduleSelectScalar = {
    id?: boolean
    projectId?: boolean
    paintSpecs?: boolean
    flooringSpecs?: boolean
    fixtureSpecs?: boolean
    metalFinish?: boolean
    styleGuide?: boolean
    generatedPdfUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type FinishScheduleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "projectId" | "paintSpecs" | "flooringSpecs" | "fixtureSpecs" | "metalFinish" | "styleGuide" | "generatedPdfUrl" | "createdAt" | "updatedAt", ExtArgs["result"]["finishSchedule"]>
  export type FinishScheduleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
  }
  export type FinishScheduleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
  }
  export type FinishScheduleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    project?: boolean | DesignProjectDefaultArgs<ExtArgs>
  }

  export type $FinishSchedulePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FinishSchedule"
    objects: {
      project: Prisma.$DesignProjectPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      projectId: string
      paintSpecs: Prisma.JsonValue
      flooringSpecs: Prisma.JsonValue
      fixtureSpecs: Prisma.JsonValue
      metalFinish: string
      styleGuide: string | null
      generatedPdfUrl: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["finishSchedule"]>
    composites: {}
  }

  type FinishScheduleGetPayload<S extends boolean | null | undefined | FinishScheduleDefaultArgs> = $Result.GetResult<Prisma.$FinishSchedulePayload, S>

  type FinishScheduleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FinishScheduleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FinishScheduleCountAggregateInputType | true
    }

  export interface FinishScheduleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FinishSchedule'], meta: { name: 'FinishSchedule' } }
    /**
     * Find zero or one FinishSchedule that matches the filter.
     * @param {FinishScheduleFindUniqueArgs} args - Arguments to find a FinishSchedule
     * @example
     * // Get one FinishSchedule
     * const finishSchedule = await prisma.finishSchedule.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FinishScheduleFindUniqueArgs>(args: SelectSubset<T, FinishScheduleFindUniqueArgs<ExtArgs>>): Prisma__FinishScheduleClient<$Result.GetResult<Prisma.$FinishSchedulePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FinishSchedule that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FinishScheduleFindUniqueOrThrowArgs} args - Arguments to find a FinishSchedule
     * @example
     * // Get one FinishSchedule
     * const finishSchedule = await prisma.finishSchedule.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FinishScheduleFindUniqueOrThrowArgs>(args: SelectSubset<T, FinishScheduleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FinishScheduleClient<$Result.GetResult<Prisma.$FinishSchedulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FinishSchedule that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinishScheduleFindFirstArgs} args - Arguments to find a FinishSchedule
     * @example
     * // Get one FinishSchedule
     * const finishSchedule = await prisma.finishSchedule.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FinishScheduleFindFirstArgs>(args?: SelectSubset<T, FinishScheduleFindFirstArgs<ExtArgs>>): Prisma__FinishScheduleClient<$Result.GetResult<Prisma.$FinishSchedulePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FinishSchedule that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinishScheduleFindFirstOrThrowArgs} args - Arguments to find a FinishSchedule
     * @example
     * // Get one FinishSchedule
     * const finishSchedule = await prisma.finishSchedule.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FinishScheduleFindFirstOrThrowArgs>(args?: SelectSubset<T, FinishScheduleFindFirstOrThrowArgs<ExtArgs>>): Prisma__FinishScheduleClient<$Result.GetResult<Prisma.$FinishSchedulePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FinishSchedules that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinishScheduleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FinishSchedules
     * const finishSchedules = await prisma.finishSchedule.findMany()
     * 
     * // Get first 10 FinishSchedules
     * const finishSchedules = await prisma.finishSchedule.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const finishScheduleWithIdOnly = await prisma.finishSchedule.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FinishScheduleFindManyArgs>(args?: SelectSubset<T, FinishScheduleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FinishSchedulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FinishSchedule.
     * @param {FinishScheduleCreateArgs} args - Arguments to create a FinishSchedule.
     * @example
     * // Create one FinishSchedule
     * const FinishSchedule = await prisma.finishSchedule.create({
     *   data: {
     *     // ... data to create a FinishSchedule
     *   }
     * })
     * 
     */
    create<T extends FinishScheduleCreateArgs>(args: SelectSubset<T, FinishScheduleCreateArgs<ExtArgs>>): Prisma__FinishScheduleClient<$Result.GetResult<Prisma.$FinishSchedulePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FinishSchedules.
     * @param {FinishScheduleCreateManyArgs} args - Arguments to create many FinishSchedules.
     * @example
     * // Create many FinishSchedules
     * const finishSchedule = await prisma.finishSchedule.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FinishScheduleCreateManyArgs>(args?: SelectSubset<T, FinishScheduleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FinishSchedules and returns the data saved in the database.
     * @param {FinishScheduleCreateManyAndReturnArgs} args - Arguments to create many FinishSchedules.
     * @example
     * // Create many FinishSchedules
     * const finishSchedule = await prisma.finishSchedule.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FinishSchedules and only return the `id`
     * const finishScheduleWithIdOnly = await prisma.finishSchedule.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FinishScheduleCreateManyAndReturnArgs>(args?: SelectSubset<T, FinishScheduleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FinishSchedulePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FinishSchedule.
     * @param {FinishScheduleDeleteArgs} args - Arguments to delete one FinishSchedule.
     * @example
     * // Delete one FinishSchedule
     * const FinishSchedule = await prisma.finishSchedule.delete({
     *   where: {
     *     // ... filter to delete one FinishSchedule
     *   }
     * })
     * 
     */
    delete<T extends FinishScheduleDeleteArgs>(args: SelectSubset<T, FinishScheduleDeleteArgs<ExtArgs>>): Prisma__FinishScheduleClient<$Result.GetResult<Prisma.$FinishSchedulePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FinishSchedule.
     * @param {FinishScheduleUpdateArgs} args - Arguments to update one FinishSchedule.
     * @example
     * // Update one FinishSchedule
     * const finishSchedule = await prisma.finishSchedule.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FinishScheduleUpdateArgs>(args: SelectSubset<T, FinishScheduleUpdateArgs<ExtArgs>>): Prisma__FinishScheduleClient<$Result.GetResult<Prisma.$FinishSchedulePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FinishSchedules.
     * @param {FinishScheduleDeleteManyArgs} args - Arguments to filter FinishSchedules to delete.
     * @example
     * // Delete a few FinishSchedules
     * const { count } = await prisma.finishSchedule.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FinishScheduleDeleteManyArgs>(args?: SelectSubset<T, FinishScheduleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FinishSchedules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinishScheduleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FinishSchedules
     * const finishSchedule = await prisma.finishSchedule.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FinishScheduleUpdateManyArgs>(args: SelectSubset<T, FinishScheduleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FinishSchedules and returns the data updated in the database.
     * @param {FinishScheduleUpdateManyAndReturnArgs} args - Arguments to update many FinishSchedules.
     * @example
     * // Update many FinishSchedules
     * const finishSchedule = await prisma.finishSchedule.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FinishSchedules and only return the `id`
     * const finishScheduleWithIdOnly = await prisma.finishSchedule.updateManyAndReturn({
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
    updateManyAndReturn<T extends FinishScheduleUpdateManyAndReturnArgs>(args: SelectSubset<T, FinishScheduleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FinishSchedulePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FinishSchedule.
     * @param {FinishScheduleUpsertArgs} args - Arguments to update or create a FinishSchedule.
     * @example
     * // Update or create a FinishSchedule
     * const finishSchedule = await prisma.finishSchedule.upsert({
     *   create: {
     *     // ... data to create a FinishSchedule
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FinishSchedule we want to update
     *   }
     * })
     */
    upsert<T extends FinishScheduleUpsertArgs>(args: SelectSubset<T, FinishScheduleUpsertArgs<ExtArgs>>): Prisma__FinishScheduleClient<$Result.GetResult<Prisma.$FinishSchedulePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FinishSchedules.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinishScheduleCountArgs} args - Arguments to filter FinishSchedules to count.
     * @example
     * // Count the number of FinishSchedules
     * const count = await prisma.finishSchedule.count({
     *   where: {
     *     // ... the filter for the FinishSchedules we want to count
     *   }
     * })
    **/
    count<T extends FinishScheduleCountArgs>(
      args?: Subset<T, FinishScheduleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FinishScheduleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FinishSchedule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinishScheduleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends FinishScheduleAggregateArgs>(args: Subset<T, FinishScheduleAggregateArgs>): Prisma.PrismaPromise<GetFinishScheduleAggregateType<T>>

    /**
     * Group by FinishSchedule.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FinishScheduleGroupByArgs} args - Group by arguments.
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
      T extends FinishScheduleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FinishScheduleGroupByArgs['orderBy'] }
        : { orderBy?: FinishScheduleGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, FinishScheduleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFinishScheduleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FinishSchedule model
   */
  readonly fields: FinishScheduleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FinishSchedule.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FinishScheduleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    project<T extends DesignProjectDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DesignProjectDefaultArgs<ExtArgs>>): Prisma__DesignProjectClient<$Result.GetResult<Prisma.$DesignProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the FinishSchedule model
   */
  interface FinishScheduleFieldRefs {
    readonly id: FieldRef<"FinishSchedule", 'String'>
    readonly projectId: FieldRef<"FinishSchedule", 'String'>
    readonly paintSpecs: FieldRef<"FinishSchedule", 'Json'>
    readonly flooringSpecs: FieldRef<"FinishSchedule", 'Json'>
    readonly fixtureSpecs: FieldRef<"FinishSchedule", 'Json'>
    readonly metalFinish: FieldRef<"FinishSchedule", 'String'>
    readonly styleGuide: FieldRef<"FinishSchedule", 'String'>
    readonly generatedPdfUrl: FieldRef<"FinishSchedule", 'String'>
    readonly createdAt: FieldRef<"FinishSchedule", 'DateTime'>
    readonly updatedAt: FieldRef<"FinishSchedule", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FinishSchedule findUnique
   */
  export type FinishScheduleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinishSchedule
     */
    select?: FinishScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinishSchedule
     */
    omit?: FinishScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinishScheduleInclude<ExtArgs> | null
    /**
     * Filter, which FinishSchedule to fetch.
     */
    where: FinishScheduleWhereUniqueInput
  }

  /**
   * FinishSchedule findUniqueOrThrow
   */
  export type FinishScheduleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinishSchedule
     */
    select?: FinishScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinishSchedule
     */
    omit?: FinishScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinishScheduleInclude<ExtArgs> | null
    /**
     * Filter, which FinishSchedule to fetch.
     */
    where: FinishScheduleWhereUniqueInput
  }

  /**
   * FinishSchedule findFirst
   */
  export type FinishScheduleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinishSchedule
     */
    select?: FinishScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinishSchedule
     */
    omit?: FinishScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinishScheduleInclude<ExtArgs> | null
    /**
     * Filter, which FinishSchedule to fetch.
     */
    where?: FinishScheduleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FinishSchedules to fetch.
     */
    orderBy?: FinishScheduleOrderByWithRelationInput | FinishScheduleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FinishSchedules.
     */
    cursor?: FinishScheduleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FinishSchedules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FinishSchedules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FinishSchedules.
     */
    distinct?: FinishScheduleScalarFieldEnum | FinishScheduleScalarFieldEnum[]
  }

  /**
   * FinishSchedule findFirstOrThrow
   */
  export type FinishScheduleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinishSchedule
     */
    select?: FinishScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinishSchedule
     */
    omit?: FinishScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinishScheduleInclude<ExtArgs> | null
    /**
     * Filter, which FinishSchedule to fetch.
     */
    where?: FinishScheduleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FinishSchedules to fetch.
     */
    orderBy?: FinishScheduleOrderByWithRelationInput | FinishScheduleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FinishSchedules.
     */
    cursor?: FinishScheduleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FinishSchedules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FinishSchedules.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FinishSchedules.
     */
    distinct?: FinishScheduleScalarFieldEnum | FinishScheduleScalarFieldEnum[]
  }

  /**
   * FinishSchedule findMany
   */
  export type FinishScheduleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinishSchedule
     */
    select?: FinishScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinishSchedule
     */
    omit?: FinishScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinishScheduleInclude<ExtArgs> | null
    /**
     * Filter, which FinishSchedules to fetch.
     */
    where?: FinishScheduleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FinishSchedules to fetch.
     */
    orderBy?: FinishScheduleOrderByWithRelationInput | FinishScheduleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FinishSchedules.
     */
    cursor?: FinishScheduleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FinishSchedules from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FinishSchedules.
     */
    skip?: number
    distinct?: FinishScheduleScalarFieldEnum | FinishScheduleScalarFieldEnum[]
  }

  /**
   * FinishSchedule create
   */
  export type FinishScheduleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinishSchedule
     */
    select?: FinishScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinishSchedule
     */
    omit?: FinishScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinishScheduleInclude<ExtArgs> | null
    /**
     * The data needed to create a FinishSchedule.
     */
    data: XOR<FinishScheduleCreateInput, FinishScheduleUncheckedCreateInput>
  }

  /**
   * FinishSchedule createMany
   */
  export type FinishScheduleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FinishSchedules.
     */
    data: FinishScheduleCreateManyInput | FinishScheduleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FinishSchedule createManyAndReturn
   */
  export type FinishScheduleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinishSchedule
     */
    select?: FinishScheduleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FinishSchedule
     */
    omit?: FinishScheduleOmit<ExtArgs> | null
    /**
     * The data used to create many FinishSchedules.
     */
    data: FinishScheduleCreateManyInput | FinishScheduleCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinishScheduleIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FinishSchedule update
   */
  export type FinishScheduleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinishSchedule
     */
    select?: FinishScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinishSchedule
     */
    omit?: FinishScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinishScheduleInclude<ExtArgs> | null
    /**
     * The data needed to update a FinishSchedule.
     */
    data: XOR<FinishScheduleUpdateInput, FinishScheduleUncheckedUpdateInput>
    /**
     * Choose, which FinishSchedule to update.
     */
    where: FinishScheduleWhereUniqueInput
  }

  /**
   * FinishSchedule updateMany
   */
  export type FinishScheduleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FinishSchedules.
     */
    data: XOR<FinishScheduleUpdateManyMutationInput, FinishScheduleUncheckedUpdateManyInput>
    /**
     * Filter which FinishSchedules to update
     */
    where?: FinishScheduleWhereInput
    /**
     * Limit how many FinishSchedules to update.
     */
    limit?: number
  }

  /**
   * FinishSchedule updateManyAndReturn
   */
  export type FinishScheduleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinishSchedule
     */
    select?: FinishScheduleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FinishSchedule
     */
    omit?: FinishScheduleOmit<ExtArgs> | null
    /**
     * The data used to update FinishSchedules.
     */
    data: XOR<FinishScheduleUpdateManyMutationInput, FinishScheduleUncheckedUpdateManyInput>
    /**
     * Filter which FinishSchedules to update
     */
    where?: FinishScheduleWhereInput
    /**
     * Limit how many FinishSchedules to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinishScheduleIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FinishSchedule upsert
   */
  export type FinishScheduleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinishSchedule
     */
    select?: FinishScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinishSchedule
     */
    omit?: FinishScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinishScheduleInclude<ExtArgs> | null
    /**
     * The filter to search for the FinishSchedule to update in case it exists.
     */
    where: FinishScheduleWhereUniqueInput
    /**
     * In case the FinishSchedule found by the `where` argument doesn't exist, create a new FinishSchedule with this data.
     */
    create: XOR<FinishScheduleCreateInput, FinishScheduleUncheckedCreateInput>
    /**
     * In case the FinishSchedule was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FinishScheduleUpdateInput, FinishScheduleUncheckedUpdateInput>
  }

  /**
   * FinishSchedule delete
   */
  export type FinishScheduleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinishSchedule
     */
    select?: FinishScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinishSchedule
     */
    omit?: FinishScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinishScheduleInclude<ExtArgs> | null
    /**
     * Filter which FinishSchedule to delete.
     */
    where: FinishScheduleWhereUniqueInput
  }

  /**
   * FinishSchedule deleteMany
   */
  export type FinishScheduleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FinishSchedules to delete
     */
    where?: FinishScheduleWhereInput
    /**
     * Limit how many FinishSchedules to delete.
     */
    limit?: number
  }

  /**
   * FinishSchedule without action
   */
  export type FinishScheduleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FinishSchedule
     */
    select?: FinishScheduleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FinishSchedule
     */
    omit?: FinishScheduleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FinishScheduleInclude<ExtArgs> | null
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


  export const AnalysisScalarFieldEnum: {
    id: 'id',
    address: 'address',
    propertyData: 'propertyData',
    yieldCalculations: 'yieldCalculations',
    riskAssessment: 'riskAssessment',
    calculatorInputs: 'calculatorInputs',
    verdict: 'verdict',
    verdictReason: 'verdictReason',
    shareId: 'shareId',
    createdAt: 'createdAt'
  };

  export type AnalysisScalarFieldEnum = (typeof AnalysisScalarFieldEnum)[keyof typeof AnalysisScalarFieldEnum]


  export const DesignProjectScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    name: 'name',
    propertyAddress: 'propertyAddress',
    linkedAnalysisId: 'linkedAnalysisId',
    targetPersona: 'targetPersona',
    budget: 'budget',
    metalFinish: 'metalFinish',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type DesignProjectScalarFieldEnum = (typeof DesignProjectScalarFieldEnum)[keyof typeof DesignProjectScalarFieldEnum]


  export const DesignRoomScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    roomType: 'roomType',
    name: 'name',
    widthFt: 'widthFt',
    lengthFt: 'lengthFt',
    heightFt: 'heightFt',
    sqft: 'sqft',
    originalPhotos: 'originalPhotos',
    photoAnalysis: 'photoAnalysis',
    renderedImages: 'renderedImages',
    selectedRender: 'selectedRender',
    styleNotes: 'styleNotes',
    generationStatus: 'generationStatus',
    generationError: 'generationError',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type DesignRoomScalarFieldEnum = (typeof DesignRoomScalarFieldEnum)[keyof typeof DesignRoomScalarFieldEnum]


  export const RoomProductScalarFieldEnum: {
    id: 'id',
    roomId: 'roomId',
    name: 'name',
    category: 'category',
    description: 'description',
    imageUrl: 'imageUrl',
    price: 'price',
    retailer: 'retailer',
    productUrl: 'productUrl',
    sku: 'sku',
    aiConfidence: 'aiConfidence',
    coordinates: 'coordinates',
    matchReason: 'matchReason',
    alternatives: 'alternatives',
    createdAt: 'createdAt'
  };

  export type RoomProductScalarFieldEnum = (typeof RoomProductScalarFieldEnum)[keyof typeof RoomProductScalarFieldEnum]


  export const ShoppingCartItemScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    productId: 'productId',
    quantity: 'quantity',
    notes: 'notes',
    createdAt: 'createdAt'
  };

  export type ShoppingCartItemScalarFieldEnum = (typeof ShoppingCartItemScalarFieldEnum)[keyof typeof ShoppingCartItemScalarFieldEnum]


  export const FinishScheduleScalarFieldEnum: {
    id: 'id',
    projectId: 'projectId',
    paintSpecs: 'paintSpecs',
    flooringSpecs: 'flooringSpecs',
    fixtureSpecs: 'fixtureSpecs',
    metalFinish: 'metalFinish',
    styleGuide: 'styleGuide',
    generatedPdfUrl: 'generatedPdfUrl',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type FinishScheduleScalarFieldEnum = (typeof FinishScheduleScalarFieldEnum)[keyof typeof FinishScheduleScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    
  /**
   * Deep Input Types
   */


  export type AnalysisWhereInput = {
    AND?: AnalysisWhereInput | AnalysisWhereInput[]
    OR?: AnalysisWhereInput[]
    NOT?: AnalysisWhereInput | AnalysisWhereInput[]
    id?: StringFilter<"Analysis"> | string
    address?: StringFilter<"Analysis"> | string
    propertyData?: JsonFilter<"Analysis">
    yieldCalculations?: JsonFilter<"Analysis">
    riskAssessment?: JsonFilter<"Analysis">
    calculatorInputs?: JsonFilter<"Analysis">
    verdict?: StringFilter<"Analysis"> | string
    verdictReason?: StringFilter<"Analysis"> | string
    shareId?: StringFilter<"Analysis"> | string
    createdAt?: DateTimeFilter<"Analysis"> | Date | string
    designProjects?: DesignProjectListRelationFilter
  }

  export type AnalysisOrderByWithRelationInput = {
    id?: SortOrder
    address?: SortOrder
    propertyData?: SortOrder
    yieldCalculations?: SortOrder
    riskAssessment?: SortOrder
    calculatorInputs?: SortOrder
    verdict?: SortOrder
    verdictReason?: SortOrder
    shareId?: SortOrder
    createdAt?: SortOrder
    designProjects?: DesignProjectOrderByRelationAggregateInput
  }

  export type AnalysisWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    shareId?: string
    AND?: AnalysisWhereInput | AnalysisWhereInput[]
    OR?: AnalysisWhereInput[]
    NOT?: AnalysisWhereInput | AnalysisWhereInput[]
    address?: StringFilter<"Analysis"> | string
    propertyData?: JsonFilter<"Analysis">
    yieldCalculations?: JsonFilter<"Analysis">
    riskAssessment?: JsonFilter<"Analysis">
    calculatorInputs?: JsonFilter<"Analysis">
    verdict?: StringFilter<"Analysis"> | string
    verdictReason?: StringFilter<"Analysis"> | string
    createdAt?: DateTimeFilter<"Analysis"> | Date | string
    designProjects?: DesignProjectListRelationFilter
  }, "id" | "shareId">

  export type AnalysisOrderByWithAggregationInput = {
    id?: SortOrder
    address?: SortOrder
    propertyData?: SortOrder
    yieldCalculations?: SortOrder
    riskAssessment?: SortOrder
    calculatorInputs?: SortOrder
    verdict?: SortOrder
    verdictReason?: SortOrder
    shareId?: SortOrder
    createdAt?: SortOrder
    _count?: AnalysisCountOrderByAggregateInput
    _max?: AnalysisMaxOrderByAggregateInput
    _min?: AnalysisMinOrderByAggregateInput
  }

  export type AnalysisScalarWhereWithAggregatesInput = {
    AND?: AnalysisScalarWhereWithAggregatesInput | AnalysisScalarWhereWithAggregatesInput[]
    OR?: AnalysisScalarWhereWithAggregatesInput[]
    NOT?: AnalysisScalarWhereWithAggregatesInput | AnalysisScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Analysis"> | string
    address?: StringWithAggregatesFilter<"Analysis"> | string
    propertyData?: JsonWithAggregatesFilter<"Analysis">
    yieldCalculations?: JsonWithAggregatesFilter<"Analysis">
    riskAssessment?: JsonWithAggregatesFilter<"Analysis">
    calculatorInputs?: JsonWithAggregatesFilter<"Analysis">
    verdict?: StringWithAggregatesFilter<"Analysis"> | string
    verdictReason?: StringWithAggregatesFilter<"Analysis"> | string
    shareId?: StringWithAggregatesFilter<"Analysis"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Analysis"> | Date | string
  }

  export type DesignProjectWhereInput = {
    AND?: DesignProjectWhereInput | DesignProjectWhereInput[]
    OR?: DesignProjectWhereInput[]
    NOT?: DesignProjectWhereInput | DesignProjectWhereInput[]
    id?: StringFilter<"DesignProject"> | string
    userId?: StringNullableFilter<"DesignProject"> | string | null
    name?: StringFilter<"DesignProject"> | string
    propertyAddress?: StringNullableFilter<"DesignProject"> | string | null
    linkedAnalysisId?: StringNullableFilter<"DesignProject"> | string | null
    targetPersona?: StringFilter<"DesignProject"> | string
    budget?: StringFilter<"DesignProject"> | string
    metalFinish?: StringFilter<"DesignProject"> | string
    status?: StringFilter<"DesignProject"> | string
    createdAt?: DateTimeFilter<"DesignProject"> | Date | string
    updatedAt?: DateTimeFilter<"DesignProject"> | Date | string
    linkedAnalysis?: XOR<AnalysisNullableScalarRelationFilter, AnalysisWhereInput> | null
    rooms?: DesignRoomListRelationFilter
    cartItems?: ShoppingCartItemListRelationFilter
    finishSchedule?: XOR<FinishScheduleNullableScalarRelationFilter, FinishScheduleWhereInput> | null
  }

  export type DesignProjectOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    name?: SortOrder
    propertyAddress?: SortOrderInput | SortOrder
    linkedAnalysisId?: SortOrderInput | SortOrder
    targetPersona?: SortOrder
    budget?: SortOrder
    metalFinish?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    linkedAnalysis?: AnalysisOrderByWithRelationInput
    rooms?: DesignRoomOrderByRelationAggregateInput
    cartItems?: ShoppingCartItemOrderByRelationAggregateInput
    finishSchedule?: FinishScheduleOrderByWithRelationInput
  }

  export type DesignProjectWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DesignProjectWhereInput | DesignProjectWhereInput[]
    OR?: DesignProjectWhereInput[]
    NOT?: DesignProjectWhereInput | DesignProjectWhereInput[]
    userId?: StringNullableFilter<"DesignProject"> | string | null
    name?: StringFilter<"DesignProject"> | string
    propertyAddress?: StringNullableFilter<"DesignProject"> | string | null
    linkedAnalysisId?: StringNullableFilter<"DesignProject"> | string | null
    targetPersona?: StringFilter<"DesignProject"> | string
    budget?: StringFilter<"DesignProject"> | string
    metalFinish?: StringFilter<"DesignProject"> | string
    status?: StringFilter<"DesignProject"> | string
    createdAt?: DateTimeFilter<"DesignProject"> | Date | string
    updatedAt?: DateTimeFilter<"DesignProject"> | Date | string
    linkedAnalysis?: XOR<AnalysisNullableScalarRelationFilter, AnalysisWhereInput> | null
    rooms?: DesignRoomListRelationFilter
    cartItems?: ShoppingCartItemListRelationFilter
    finishSchedule?: XOR<FinishScheduleNullableScalarRelationFilter, FinishScheduleWhereInput> | null
  }, "id">

  export type DesignProjectOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    name?: SortOrder
    propertyAddress?: SortOrderInput | SortOrder
    linkedAnalysisId?: SortOrderInput | SortOrder
    targetPersona?: SortOrder
    budget?: SortOrder
    metalFinish?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: DesignProjectCountOrderByAggregateInput
    _max?: DesignProjectMaxOrderByAggregateInput
    _min?: DesignProjectMinOrderByAggregateInput
  }

  export type DesignProjectScalarWhereWithAggregatesInput = {
    AND?: DesignProjectScalarWhereWithAggregatesInput | DesignProjectScalarWhereWithAggregatesInput[]
    OR?: DesignProjectScalarWhereWithAggregatesInput[]
    NOT?: DesignProjectScalarWhereWithAggregatesInput | DesignProjectScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DesignProject"> | string
    userId?: StringNullableWithAggregatesFilter<"DesignProject"> | string | null
    name?: StringWithAggregatesFilter<"DesignProject"> | string
    propertyAddress?: StringNullableWithAggregatesFilter<"DesignProject"> | string | null
    linkedAnalysisId?: StringNullableWithAggregatesFilter<"DesignProject"> | string | null
    targetPersona?: StringWithAggregatesFilter<"DesignProject"> | string
    budget?: StringWithAggregatesFilter<"DesignProject"> | string
    metalFinish?: StringWithAggregatesFilter<"DesignProject"> | string
    status?: StringWithAggregatesFilter<"DesignProject"> | string
    createdAt?: DateTimeWithAggregatesFilter<"DesignProject"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"DesignProject"> | Date | string
  }

  export type DesignRoomWhereInput = {
    AND?: DesignRoomWhereInput | DesignRoomWhereInput[]
    OR?: DesignRoomWhereInput[]
    NOT?: DesignRoomWhereInput | DesignRoomWhereInput[]
    id?: StringFilter<"DesignRoom"> | string
    projectId?: StringFilter<"DesignRoom"> | string
    roomType?: StringFilter<"DesignRoom"> | string
    name?: StringFilter<"DesignRoom"> | string
    widthFt?: FloatNullableFilter<"DesignRoom"> | number | null
    lengthFt?: FloatNullableFilter<"DesignRoom"> | number | null
    heightFt?: FloatNullableFilter<"DesignRoom"> | number | null
    sqft?: FloatNullableFilter<"DesignRoom"> | number | null
    originalPhotos?: JsonFilter<"DesignRoom">
    photoAnalysis?: JsonNullableFilter<"DesignRoom">
    renderedImages?: JsonNullableFilter<"DesignRoom">
    selectedRender?: IntNullableFilter<"DesignRoom"> | number | null
    styleNotes?: StringNullableFilter<"DesignRoom"> | string | null
    generationStatus?: StringFilter<"DesignRoom"> | string
    generationError?: StringNullableFilter<"DesignRoom"> | string | null
    createdAt?: DateTimeFilter<"DesignRoom"> | Date | string
    updatedAt?: DateTimeFilter<"DesignRoom"> | Date | string
    project?: XOR<DesignProjectScalarRelationFilter, DesignProjectWhereInput>
    products?: RoomProductListRelationFilter
  }

  export type DesignRoomOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    roomType?: SortOrder
    name?: SortOrder
    widthFt?: SortOrderInput | SortOrder
    lengthFt?: SortOrderInput | SortOrder
    heightFt?: SortOrderInput | SortOrder
    sqft?: SortOrderInput | SortOrder
    originalPhotos?: SortOrder
    photoAnalysis?: SortOrderInput | SortOrder
    renderedImages?: SortOrderInput | SortOrder
    selectedRender?: SortOrderInput | SortOrder
    styleNotes?: SortOrderInput | SortOrder
    generationStatus?: SortOrder
    generationError?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    project?: DesignProjectOrderByWithRelationInput
    products?: RoomProductOrderByRelationAggregateInput
  }

  export type DesignRoomWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DesignRoomWhereInput | DesignRoomWhereInput[]
    OR?: DesignRoomWhereInput[]
    NOT?: DesignRoomWhereInput | DesignRoomWhereInput[]
    projectId?: StringFilter<"DesignRoom"> | string
    roomType?: StringFilter<"DesignRoom"> | string
    name?: StringFilter<"DesignRoom"> | string
    widthFt?: FloatNullableFilter<"DesignRoom"> | number | null
    lengthFt?: FloatNullableFilter<"DesignRoom"> | number | null
    heightFt?: FloatNullableFilter<"DesignRoom"> | number | null
    sqft?: FloatNullableFilter<"DesignRoom"> | number | null
    originalPhotos?: JsonFilter<"DesignRoom">
    photoAnalysis?: JsonNullableFilter<"DesignRoom">
    renderedImages?: JsonNullableFilter<"DesignRoom">
    selectedRender?: IntNullableFilter<"DesignRoom"> | number | null
    styleNotes?: StringNullableFilter<"DesignRoom"> | string | null
    generationStatus?: StringFilter<"DesignRoom"> | string
    generationError?: StringNullableFilter<"DesignRoom"> | string | null
    createdAt?: DateTimeFilter<"DesignRoom"> | Date | string
    updatedAt?: DateTimeFilter<"DesignRoom"> | Date | string
    project?: XOR<DesignProjectScalarRelationFilter, DesignProjectWhereInput>
    products?: RoomProductListRelationFilter
  }, "id">

  export type DesignRoomOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    roomType?: SortOrder
    name?: SortOrder
    widthFt?: SortOrderInput | SortOrder
    lengthFt?: SortOrderInput | SortOrder
    heightFt?: SortOrderInput | SortOrder
    sqft?: SortOrderInput | SortOrder
    originalPhotos?: SortOrder
    photoAnalysis?: SortOrderInput | SortOrder
    renderedImages?: SortOrderInput | SortOrder
    selectedRender?: SortOrderInput | SortOrder
    styleNotes?: SortOrderInput | SortOrder
    generationStatus?: SortOrder
    generationError?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: DesignRoomCountOrderByAggregateInput
    _avg?: DesignRoomAvgOrderByAggregateInput
    _max?: DesignRoomMaxOrderByAggregateInput
    _min?: DesignRoomMinOrderByAggregateInput
    _sum?: DesignRoomSumOrderByAggregateInput
  }

  export type DesignRoomScalarWhereWithAggregatesInput = {
    AND?: DesignRoomScalarWhereWithAggregatesInput | DesignRoomScalarWhereWithAggregatesInput[]
    OR?: DesignRoomScalarWhereWithAggregatesInput[]
    NOT?: DesignRoomScalarWhereWithAggregatesInput | DesignRoomScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DesignRoom"> | string
    projectId?: StringWithAggregatesFilter<"DesignRoom"> | string
    roomType?: StringWithAggregatesFilter<"DesignRoom"> | string
    name?: StringWithAggregatesFilter<"DesignRoom"> | string
    widthFt?: FloatNullableWithAggregatesFilter<"DesignRoom"> | number | null
    lengthFt?: FloatNullableWithAggregatesFilter<"DesignRoom"> | number | null
    heightFt?: FloatNullableWithAggregatesFilter<"DesignRoom"> | number | null
    sqft?: FloatNullableWithAggregatesFilter<"DesignRoom"> | number | null
    originalPhotos?: JsonWithAggregatesFilter<"DesignRoom">
    photoAnalysis?: JsonNullableWithAggregatesFilter<"DesignRoom">
    renderedImages?: JsonNullableWithAggregatesFilter<"DesignRoom">
    selectedRender?: IntNullableWithAggregatesFilter<"DesignRoom"> | number | null
    styleNotes?: StringNullableWithAggregatesFilter<"DesignRoom"> | string | null
    generationStatus?: StringWithAggregatesFilter<"DesignRoom"> | string
    generationError?: StringNullableWithAggregatesFilter<"DesignRoom"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"DesignRoom"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"DesignRoom"> | Date | string
  }

  export type RoomProductWhereInput = {
    AND?: RoomProductWhereInput | RoomProductWhereInput[]
    OR?: RoomProductWhereInput[]
    NOT?: RoomProductWhereInput | RoomProductWhereInput[]
    id?: StringFilter<"RoomProduct"> | string
    roomId?: StringFilter<"RoomProduct"> | string
    name?: StringFilter<"RoomProduct"> | string
    category?: StringFilter<"RoomProduct"> | string
    description?: StringNullableFilter<"RoomProduct"> | string | null
    imageUrl?: StringNullableFilter<"RoomProduct"> | string | null
    price?: FloatFilter<"RoomProduct"> | number
    retailer?: StringFilter<"RoomProduct"> | string
    productUrl?: StringFilter<"RoomProduct"> | string
    sku?: StringNullableFilter<"RoomProduct"> | string | null
    aiConfidence?: FloatNullableFilter<"RoomProduct"> | number | null
    coordinates?: JsonNullableFilter<"RoomProduct">
    matchReason?: StringNullableFilter<"RoomProduct"> | string | null
    alternatives?: JsonNullableFilter<"RoomProduct">
    createdAt?: DateTimeFilter<"RoomProduct"> | Date | string
    room?: XOR<DesignRoomScalarRelationFilter, DesignRoomWhereInput>
    cartItems?: ShoppingCartItemListRelationFilter
  }

  export type RoomProductOrderByWithRelationInput = {
    id?: SortOrder
    roomId?: SortOrder
    name?: SortOrder
    category?: SortOrder
    description?: SortOrderInput | SortOrder
    imageUrl?: SortOrderInput | SortOrder
    price?: SortOrder
    retailer?: SortOrder
    productUrl?: SortOrder
    sku?: SortOrderInput | SortOrder
    aiConfidence?: SortOrderInput | SortOrder
    coordinates?: SortOrderInput | SortOrder
    matchReason?: SortOrderInput | SortOrder
    alternatives?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    room?: DesignRoomOrderByWithRelationInput
    cartItems?: ShoppingCartItemOrderByRelationAggregateInput
  }

  export type RoomProductWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: RoomProductWhereInput | RoomProductWhereInput[]
    OR?: RoomProductWhereInput[]
    NOT?: RoomProductWhereInput | RoomProductWhereInput[]
    roomId?: StringFilter<"RoomProduct"> | string
    name?: StringFilter<"RoomProduct"> | string
    category?: StringFilter<"RoomProduct"> | string
    description?: StringNullableFilter<"RoomProduct"> | string | null
    imageUrl?: StringNullableFilter<"RoomProduct"> | string | null
    price?: FloatFilter<"RoomProduct"> | number
    retailer?: StringFilter<"RoomProduct"> | string
    productUrl?: StringFilter<"RoomProduct"> | string
    sku?: StringNullableFilter<"RoomProduct"> | string | null
    aiConfidence?: FloatNullableFilter<"RoomProduct"> | number | null
    coordinates?: JsonNullableFilter<"RoomProduct">
    matchReason?: StringNullableFilter<"RoomProduct"> | string | null
    alternatives?: JsonNullableFilter<"RoomProduct">
    createdAt?: DateTimeFilter<"RoomProduct"> | Date | string
    room?: XOR<DesignRoomScalarRelationFilter, DesignRoomWhereInput>
    cartItems?: ShoppingCartItemListRelationFilter
  }, "id">

  export type RoomProductOrderByWithAggregationInput = {
    id?: SortOrder
    roomId?: SortOrder
    name?: SortOrder
    category?: SortOrder
    description?: SortOrderInput | SortOrder
    imageUrl?: SortOrderInput | SortOrder
    price?: SortOrder
    retailer?: SortOrder
    productUrl?: SortOrder
    sku?: SortOrderInput | SortOrder
    aiConfidence?: SortOrderInput | SortOrder
    coordinates?: SortOrderInput | SortOrder
    matchReason?: SortOrderInput | SortOrder
    alternatives?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: RoomProductCountOrderByAggregateInput
    _avg?: RoomProductAvgOrderByAggregateInput
    _max?: RoomProductMaxOrderByAggregateInput
    _min?: RoomProductMinOrderByAggregateInput
    _sum?: RoomProductSumOrderByAggregateInput
  }

  export type RoomProductScalarWhereWithAggregatesInput = {
    AND?: RoomProductScalarWhereWithAggregatesInput | RoomProductScalarWhereWithAggregatesInput[]
    OR?: RoomProductScalarWhereWithAggregatesInput[]
    NOT?: RoomProductScalarWhereWithAggregatesInput | RoomProductScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RoomProduct"> | string
    roomId?: StringWithAggregatesFilter<"RoomProduct"> | string
    name?: StringWithAggregatesFilter<"RoomProduct"> | string
    category?: StringWithAggregatesFilter<"RoomProduct"> | string
    description?: StringNullableWithAggregatesFilter<"RoomProduct"> | string | null
    imageUrl?: StringNullableWithAggregatesFilter<"RoomProduct"> | string | null
    price?: FloatWithAggregatesFilter<"RoomProduct"> | number
    retailer?: StringWithAggregatesFilter<"RoomProduct"> | string
    productUrl?: StringWithAggregatesFilter<"RoomProduct"> | string
    sku?: StringNullableWithAggregatesFilter<"RoomProduct"> | string | null
    aiConfidence?: FloatNullableWithAggregatesFilter<"RoomProduct"> | number | null
    coordinates?: JsonNullableWithAggregatesFilter<"RoomProduct">
    matchReason?: StringNullableWithAggregatesFilter<"RoomProduct"> | string | null
    alternatives?: JsonNullableWithAggregatesFilter<"RoomProduct">
    createdAt?: DateTimeWithAggregatesFilter<"RoomProduct"> | Date | string
  }

  export type ShoppingCartItemWhereInput = {
    AND?: ShoppingCartItemWhereInput | ShoppingCartItemWhereInput[]
    OR?: ShoppingCartItemWhereInput[]
    NOT?: ShoppingCartItemWhereInput | ShoppingCartItemWhereInput[]
    id?: StringFilter<"ShoppingCartItem"> | string
    projectId?: StringFilter<"ShoppingCartItem"> | string
    productId?: StringFilter<"ShoppingCartItem"> | string
    quantity?: IntFilter<"ShoppingCartItem"> | number
    notes?: StringNullableFilter<"ShoppingCartItem"> | string | null
    createdAt?: DateTimeFilter<"ShoppingCartItem"> | Date | string
    project?: XOR<DesignProjectScalarRelationFilter, DesignProjectWhereInput>
    product?: XOR<RoomProductScalarRelationFilter, RoomProductWhereInput>
  }

  export type ShoppingCartItemOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    project?: DesignProjectOrderByWithRelationInput
    product?: RoomProductOrderByWithRelationInput
  }

  export type ShoppingCartItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    projectId_productId?: ShoppingCartItemProjectIdProductIdCompoundUniqueInput
    AND?: ShoppingCartItemWhereInput | ShoppingCartItemWhereInput[]
    OR?: ShoppingCartItemWhereInput[]
    NOT?: ShoppingCartItemWhereInput | ShoppingCartItemWhereInput[]
    projectId?: StringFilter<"ShoppingCartItem"> | string
    productId?: StringFilter<"ShoppingCartItem"> | string
    quantity?: IntFilter<"ShoppingCartItem"> | number
    notes?: StringNullableFilter<"ShoppingCartItem"> | string | null
    createdAt?: DateTimeFilter<"ShoppingCartItem"> | Date | string
    project?: XOR<DesignProjectScalarRelationFilter, DesignProjectWhereInput>
    product?: XOR<RoomProductScalarRelationFilter, RoomProductWhereInput>
  }, "id" | "projectId_productId">

  export type ShoppingCartItemOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: ShoppingCartItemCountOrderByAggregateInput
    _avg?: ShoppingCartItemAvgOrderByAggregateInput
    _max?: ShoppingCartItemMaxOrderByAggregateInput
    _min?: ShoppingCartItemMinOrderByAggregateInput
    _sum?: ShoppingCartItemSumOrderByAggregateInput
  }

  export type ShoppingCartItemScalarWhereWithAggregatesInput = {
    AND?: ShoppingCartItemScalarWhereWithAggregatesInput | ShoppingCartItemScalarWhereWithAggregatesInput[]
    OR?: ShoppingCartItemScalarWhereWithAggregatesInput[]
    NOT?: ShoppingCartItemScalarWhereWithAggregatesInput | ShoppingCartItemScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ShoppingCartItem"> | string
    projectId?: StringWithAggregatesFilter<"ShoppingCartItem"> | string
    productId?: StringWithAggregatesFilter<"ShoppingCartItem"> | string
    quantity?: IntWithAggregatesFilter<"ShoppingCartItem"> | number
    notes?: StringNullableWithAggregatesFilter<"ShoppingCartItem"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ShoppingCartItem"> | Date | string
  }

  export type FinishScheduleWhereInput = {
    AND?: FinishScheduleWhereInput | FinishScheduleWhereInput[]
    OR?: FinishScheduleWhereInput[]
    NOT?: FinishScheduleWhereInput | FinishScheduleWhereInput[]
    id?: StringFilter<"FinishSchedule"> | string
    projectId?: StringFilter<"FinishSchedule"> | string
    paintSpecs?: JsonFilter<"FinishSchedule">
    flooringSpecs?: JsonFilter<"FinishSchedule">
    fixtureSpecs?: JsonFilter<"FinishSchedule">
    metalFinish?: StringFilter<"FinishSchedule"> | string
    styleGuide?: StringNullableFilter<"FinishSchedule"> | string | null
    generatedPdfUrl?: StringNullableFilter<"FinishSchedule"> | string | null
    createdAt?: DateTimeFilter<"FinishSchedule"> | Date | string
    updatedAt?: DateTimeFilter<"FinishSchedule"> | Date | string
    project?: XOR<DesignProjectScalarRelationFilter, DesignProjectWhereInput>
  }

  export type FinishScheduleOrderByWithRelationInput = {
    id?: SortOrder
    projectId?: SortOrder
    paintSpecs?: SortOrder
    flooringSpecs?: SortOrder
    fixtureSpecs?: SortOrder
    metalFinish?: SortOrder
    styleGuide?: SortOrderInput | SortOrder
    generatedPdfUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    project?: DesignProjectOrderByWithRelationInput
  }

  export type FinishScheduleWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    projectId?: string
    AND?: FinishScheduleWhereInput | FinishScheduleWhereInput[]
    OR?: FinishScheduleWhereInput[]
    NOT?: FinishScheduleWhereInput | FinishScheduleWhereInput[]
    paintSpecs?: JsonFilter<"FinishSchedule">
    flooringSpecs?: JsonFilter<"FinishSchedule">
    fixtureSpecs?: JsonFilter<"FinishSchedule">
    metalFinish?: StringFilter<"FinishSchedule"> | string
    styleGuide?: StringNullableFilter<"FinishSchedule"> | string | null
    generatedPdfUrl?: StringNullableFilter<"FinishSchedule"> | string | null
    createdAt?: DateTimeFilter<"FinishSchedule"> | Date | string
    updatedAt?: DateTimeFilter<"FinishSchedule"> | Date | string
    project?: XOR<DesignProjectScalarRelationFilter, DesignProjectWhereInput>
  }, "id" | "projectId">

  export type FinishScheduleOrderByWithAggregationInput = {
    id?: SortOrder
    projectId?: SortOrder
    paintSpecs?: SortOrder
    flooringSpecs?: SortOrder
    fixtureSpecs?: SortOrder
    metalFinish?: SortOrder
    styleGuide?: SortOrderInput | SortOrder
    generatedPdfUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: FinishScheduleCountOrderByAggregateInput
    _max?: FinishScheduleMaxOrderByAggregateInput
    _min?: FinishScheduleMinOrderByAggregateInput
  }

  export type FinishScheduleScalarWhereWithAggregatesInput = {
    AND?: FinishScheduleScalarWhereWithAggregatesInput | FinishScheduleScalarWhereWithAggregatesInput[]
    OR?: FinishScheduleScalarWhereWithAggregatesInput[]
    NOT?: FinishScheduleScalarWhereWithAggregatesInput | FinishScheduleScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"FinishSchedule"> | string
    projectId?: StringWithAggregatesFilter<"FinishSchedule"> | string
    paintSpecs?: JsonWithAggregatesFilter<"FinishSchedule">
    flooringSpecs?: JsonWithAggregatesFilter<"FinishSchedule">
    fixtureSpecs?: JsonWithAggregatesFilter<"FinishSchedule">
    metalFinish?: StringWithAggregatesFilter<"FinishSchedule"> | string
    styleGuide?: StringNullableWithAggregatesFilter<"FinishSchedule"> | string | null
    generatedPdfUrl?: StringNullableWithAggregatesFilter<"FinishSchedule"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"FinishSchedule"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"FinishSchedule"> | Date | string
  }

  export type AnalysisCreateInput = {
    id?: string
    address: string
    propertyData: JsonNullValueInput | InputJsonValue
    yieldCalculations: JsonNullValueInput | InputJsonValue
    riskAssessment: JsonNullValueInput | InputJsonValue
    calculatorInputs: JsonNullValueInput | InputJsonValue
    verdict: string
    verdictReason: string
    shareId: string
    createdAt?: Date | string
    designProjects?: DesignProjectCreateNestedManyWithoutLinkedAnalysisInput
  }

  export type AnalysisUncheckedCreateInput = {
    id?: string
    address: string
    propertyData: JsonNullValueInput | InputJsonValue
    yieldCalculations: JsonNullValueInput | InputJsonValue
    riskAssessment: JsonNullValueInput | InputJsonValue
    calculatorInputs: JsonNullValueInput | InputJsonValue
    verdict: string
    verdictReason: string
    shareId: string
    createdAt?: Date | string
    designProjects?: DesignProjectUncheckedCreateNestedManyWithoutLinkedAnalysisInput
  }

  export type AnalysisUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    propertyData?: JsonNullValueInput | InputJsonValue
    yieldCalculations?: JsonNullValueInput | InputJsonValue
    riskAssessment?: JsonNullValueInput | InputJsonValue
    calculatorInputs?: JsonNullValueInput | InputJsonValue
    verdict?: StringFieldUpdateOperationsInput | string
    verdictReason?: StringFieldUpdateOperationsInput | string
    shareId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    designProjects?: DesignProjectUpdateManyWithoutLinkedAnalysisNestedInput
  }

  export type AnalysisUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    propertyData?: JsonNullValueInput | InputJsonValue
    yieldCalculations?: JsonNullValueInput | InputJsonValue
    riskAssessment?: JsonNullValueInput | InputJsonValue
    calculatorInputs?: JsonNullValueInput | InputJsonValue
    verdict?: StringFieldUpdateOperationsInput | string
    verdictReason?: StringFieldUpdateOperationsInput | string
    shareId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    designProjects?: DesignProjectUncheckedUpdateManyWithoutLinkedAnalysisNestedInput
  }

  export type AnalysisCreateManyInput = {
    id?: string
    address: string
    propertyData: JsonNullValueInput | InputJsonValue
    yieldCalculations: JsonNullValueInput | InputJsonValue
    riskAssessment: JsonNullValueInput | InputJsonValue
    calculatorInputs: JsonNullValueInput | InputJsonValue
    verdict: string
    verdictReason: string
    shareId: string
    createdAt?: Date | string
  }

  export type AnalysisUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    propertyData?: JsonNullValueInput | InputJsonValue
    yieldCalculations?: JsonNullValueInput | InputJsonValue
    riskAssessment?: JsonNullValueInput | InputJsonValue
    calculatorInputs?: JsonNullValueInput | InputJsonValue
    verdict?: StringFieldUpdateOperationsInput | string
    verdictReason?: StringFieldUpdateOperationsInput | string
    shareId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnalysisUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    propertyData?: JsonNullValueInput | InputJsonValue
    yieldCalculations?: JsonNullValueInput | InputJsonValue
    riskAssessment?: JsonNullValueInput | InputJsonValue
    calculatorInputs?: JsonNullValueInput | InputJsonValue
    verdict?: StringFieldUpdateOperationsInput | string
    verdictReason?: StringFieldUpdateOperationsInput | string
    shareId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DesignProjectCreateInput = {
    id?: string
    userId?: string | null
    name: string
    propertyAddress?: string | null
    targetPersona: string
    budget: string
    metalFinish?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    linkedAnalysis?: AnalysisCreateNestedOneWithoutDesignProjectsInput
    rooms?: DesignRoomCreateNestedManyWithoutProjectInput
    cartItems?: ShoppingCartItemCreateNestedManyWithoutProjectInput
    finishSchedule?: FinishScheduleCreateNestedOneWithoutProjectInput
  }

  export type DesignProjectUncheckedCreateInput = {
    id?: string
    userId?: string | null
    name: string
    propertyAddress?: string | null
    linkedAnalysisId?: string | null
    targetPersona: string
    budget: string
    metalFinish?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    rooms?: DesignRoomUncheckedCreateNestedManyWithoutProjectInput
    cartItems?: ShoppingCartItemUncheckedCreateNestedManyWithoutProjectInput
    finishSchedule?: FinishScheduleUncheckedCreateNestedOneWithoutProjectInput
  }

  export type DesignProjectUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    propertyAddress?: NullableStringFieldUpdateOperationsInput | string | null
    targetPersona?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    metalFinish?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    linkedAnalysis?: AnalysisUpdateOneWithoutDesignProjectsNestedInput
    rooms?: DesignRoomUpdateManyWithoutProjectNestedInput
    cartItems?: ShoppingCartItemUpdateManyWithoutProjectNestedInput
    finishSchedule?: FinishScheduleUpdateOneWithoutProjectNestedInput
  }

  export type DesignProjectUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    propertyAddress?: NullableStringFieldUpdateOperationsInput | string | null
    linkedAnalysisId?: NullableStringFieldUpdateOperationsInput | string | null
    targetPersona?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    metalFinish?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rooms?: DesignRoomUncheckedUpdateManyWithoutProjectNestedInput
    cartItems?: ShoppingCartItemUncheckedUpdateManyWithoutProjectNestedInput
    finishSchedule?: FinishScheduleUncheckedUpdateOneWithoutProjectNestedInput
  }

  export type DesignProjectCreateManyInput = {
    id?: string
    userId?: string | null
    name: string
    propertyAddress?: string | null
    linkedAnalysisId?: string | null
    targetPersona: string
    budget: string
    metalFinish?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DesignProjectUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    propertyAddress?: NullableStringFieldUpdateOperationsInput | string | null
    targetPersona?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    metalFinish?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DesignProjectUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    propertyAddress?: NullableStringFieldUpdateOperationsInput | string | null
    linkedAnalysisId?: NullableStringFieldUpdateOperationsInput | string | null
    targetPersona?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    metalFinish?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DesignRoomCreateInput = {
    id?: string
    roomType: string
    name: string
    widthFt?: number | null
    lengthFt?: number | null
    heightFt?: number | null
    sqft?: number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: number | null
    styleNotes?: string | null
    generationStatus?: string
    generationError?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    project: DesignProjectCreateNestedOneWithoutRoomsInput
    products?: RoomProductCreateNestedManyWithoutRoomInput
  }

  export type DesignRoomUncheckedCreateInput = {
    id?: string
    projectId: string
    roomType: string
    name: string
    widthFt?: number | null
    lengthFt?: number | null
    heightFt?: number | null
    sqft?: number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: number | null
    styleNotes?: string | null
    generationStatus?: string
    generationError?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: RoomProductUncheckedCreateNestedManyWithoutRoomInput
  }

  export type DesignRoomUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    widthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    lengthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    heightFt?: NullableFloatFieldUpdateOperationsInput | number | null
    sqft?: NullableFloatFieldUpdateOperationsInput | number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: NullableIntFieldUpdateOperationsInput | number | null
    styleNotes?: NullableStringFieldUpdateOperationsInput | string | null
    generationStatus?: StringFieldUpdateOperationsInput | string
    generationError?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: DesignProjectUpdateOneRequiredWithoutRoomsNestedInput
    products?: RoomProductUpdateManyWithoutRoomNestedInput
  }

  export type DesignRoomUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    roomType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    widthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    lengthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    heightFt?: NullableFloatFieldUpdateOperationsInput | number | null
    sqft?: NullableFloatFieldUpdateOperationsInput | number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: NullableIntFieldUpdateOperationsInput | number | null
    styleNotes?: NullableStringFieldUpdateOperationsInput | string | null
    generationStatus?: StringFieldUpdateOperationsInput | string
    generationError?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: RoomProductUncheckedUpdateManyWithoutRoomNestedInput
  }

  export type DesignRoomCreateManyInput = {
    id?: string
    projectId: string
    roomType: string
    name: string
    widthFt?: number | null
    lengthFt?: number | null
    heightFt?: number | null
    sqft?: number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: number | null
    styleNotes?: string | null
    generationStatus?: string
    generationError?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DesignRoomUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    widthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    lengthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    heightFt?: NullableFloatFieldUpdateOperationsInput | number | null
    sqft?: NullableFloatFieldUpdateOperationsInput | number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: NullableIntFieldUpdateOperationsInput | number | null
    styleNotes?: NullableStringFieldUpdateOperationsInput | string | null
    generationStatus?: StringFieldUpdateOperationsInput | string
    generationError?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DesignRoomUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    roomType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    widthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    lengthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    heightFt?: NullableFloatFieldUpdateOperationsInput | number | null
    sqft?: NullableFloatFieldUpdateOperationsInput | number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: NullableIntFieldUpdateOperationsInput | number | null
    styleNotes?: NullableStringFieldUpdateOperationsInput | string | null
    generationStatus?: StringFieldUpdateOperationsInput | string
    generationError?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoomProductCreateInput = {
    id?: string
    name: string
    category: string
    description?: string | null
    imageUrl?: string | null
    price: number
    retailer: string
    productUrl: string
    sku?: string | null
    aiConfidence?: number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    room: DesignRoomCreateNestedOneWithoutProductsInput
    cartItems?: ShoppingCartItemCreateNestedManyWithoutProductInput
  }

  export type RoomProductUncheckedCreateInput = {
    id?: string
    roomId: string
    name: string
    category: string
    description?: string | null
    imageUrl?: string | null
    price: number
    retailer: string
    productUrl: string
    sku?: string | null
    aiConfidence?: number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    cartItems?: ShoppingCartItemUncheckedCreateNestedManyWithoutProductInput
  }

  export type RoomProductUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    retailer?: StringFieldUpdateOperationsInput | string
    productUrl?: StringFieldUpdateOperationsInput | string
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    aiConfidence?: NullableFloatFieldUpdateOperationsInput | number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: NullableStringFieldUpdateOperationsInput | string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    room?: DesignRoomUpdateOneRequiredWithoutProductsNestedInput
    cartItems?: ShoppingCartItemUpdateManyWithoutProductNestedInput
  }

  export type RoomProductUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    retailer?: StringFieldUpdateOperationsInput | string
    productUrl?: StringFieldUpdateOperationsInput | string
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    aiConfidence?: NullableFloatFieldUpdateOperationsInput | number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: NullableStringFieldUpdateOperationsInput | string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cartItems?: ShoppingCartItemUncheckedUpdateManyWithoutProductNestedInput
  }

  export type RoomProductCreateManyInput = {
    id?: string
    roomId: string
    name: string
    category: string
    description?: string | null
    imageUrl?: string | null
    price: number
    retailer: string
    productUrl: string
    sku?: string | null
    aiConfidence?: number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type RoomProductUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    retailer?: StringFieldUpdateOperationsInput | string
    productUrl?: StringFieldUpdateOperationsInput | string
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    aiConfidence?: NullableFloatFieldUpdateOperationsInput | number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: NullableStringFieldUpdateOperationsInput | string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoomProductUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    retailer?: StringFieldUpdateOperationsInput | string
    productUrl?: StringFieldUpdateOperationsInput | string
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    aiConfidence?: NullableFloatFieldUpdateOperationsInput | number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: NullableStringFieldUpdateOperationsInput | string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShoppingCartItemCreateInput = {
    id?: string
    quantity?: number
    notes?: string | null
    createdAt?: Date | string
    project: DesignProjectCreateNestedOneWithoutCartItemsInput
    product: RoomProductCreateNestedOneWithoutCartItemsInput
  }

  export type ShoppingCartItemUncheckedCreateInput = {
    id?: string
    projectId: string
    productId: string
    quantity?: number
    notes?: string | null
    createdAt?: Date | string
  }

  export type ShoppingCartItemUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: DesignProjectUpdateOneRequiredWithoutCartItemsNestedInput
    product?: RoomProductUpdateOneRequiredWithoutCartItemsNestedInput
  }

  export type ShoppingCartItemUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShoppingCartItemCreateManyInput = {
    id?: string
    projectId: string
    productId: string
    quantity?: number
    notes?: string | null
    createdAt?: Date | string
  }

  export type ShoppingCartItemUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShoppingCartItemUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FinishScheduleCreateInput = {
    id?: string
    paintSpecs?: JsonNullValueInput | InputJsonValue
    flooringSpecs?: JsonNullValueInput | InputJsonValue
    fixtureSpecs?: JsonNullValueInput | InputJsonValue
    metalFinish: string
    styleGuide?: string | null
    generatedPdfUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    project: DesignProjectCreateNestedOneWithoutFinishScheduleInput
  }

  export type FinishScheduleUncheckedCreateInput = {
    id?: string
    projectId: string
    paintSpecs?: JsonNullValueInput | InputJsonValue
    flooringSpecs?: JsonNullValueInput | InputJsonValue
    fixtureSpecs?: JsonNullValueInput | InputJsonValue
    metalFinish: string
    styleGuide?: string | null
    generatedPdfUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FinishScheduleUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    paintSpecs?: JsonNullValueInput | InputJsonValue
    flooringSpecs?: JsonNullValueInput | InputJsonValue
    fixtureSpecs?: JsonNullValueInput | InputJsonValue
    metalFinish?: StringFieldUpdateOperationsInput | string
    styleGuide?: NullableStringFieldUpdateOperationsInput | string | null
    generatedPdfUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: DesignProjectUpdateOneRequiredWithoutFinishScheduleNestedInput
  }

  export type FinishScheduleUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    paintSpecs?: JsonNullValueInput | InputJsonValue
    flooringSpecs?: JsonNullValueInput | InputJsonValue
    fixtureSpecs?: JsonNullValueInput | InputJsonValue
    metalFinish?: StringFieldUpdateOperationsInput | string
    styleGuide?: NullableStringFieldUpdateOperationsInput | string | null
    generatedPdfUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FinishScheduleCreateManyInput = {
    id?: string
    projectId: string
    paintSpecs?: JsonNullValueInput | InputJsonValue
    flooringSpecs?: JsonNullValueInput | InputJsonValue
    fixtureSpecs?: JsonNullValueInput | InputJsonValue
    metalFinish: string
    styleGuide?: string | null
    generatedPdfUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FinishScheduleUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    paintSpecs?: JsonNullValueInput | InputJsonValue
    flooringSpecs?: JsonNullValueInput | InputJsonValue
    fixtureSpecs?: JsonNullValueInput | InputJsonValue
    metalFinish?: StringFieldUpdateOperationsInput | string
    styleGuide?: NullableStringFieldUpdateOperationsInput | string | null
    generatedPdfUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FinishScheduleUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    paintSpecs?: JsonNullValueInput | InputJsonValue
    flooringSpecs?: JsonNullValueInput | InputJsonValue
    fixtureSpecs?: JsonNullValueInput | InputJsonValue
    metalFinish?: StringFieldUpdateOperationsInput | string
    styleGuide?: NullableStringFieldUpdateOperationsInput | string | null
    generatedPdfUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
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

  export type DesignProjectListRelationFilter = {
    every?: DesignProjectWhereInput
    some?: DesignProjectWhereInput
    none?: DesignProjectWhereInput
  }

  export type DesignProjectOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AnalysisCountOrderByAggregateInput = {
    id?: SortOrder
    address?: SortOrder
    propertyData?: SortOrder
    yieldCalculations?: SortOrder
    riskAssessment?: SortOrder
    calculatorInputs?: SortOrder
    verdict?: SortOrder
    verdictReason?: SortOrder
    shareId?: SortOrder
    createdAt?: SortOrder
  }

  export type AnalysisMaxOrderByAggregateInput = {
    id?: SortOrder
    address?: SortOrder
    verdict?: SortOrder
    verdictReason?: SortOrder
    shareId?: SortOrder
    createdAt?: SortOrder
  }

  export type AnalysisMinOrderByAggregateInput = {
    id?: SortOrder
    address?: SortOrder
    verdict?: SortOrder
    verdictReason?: SortOrder
    shareId?: SortOrder
    createdAt?: SortOrder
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
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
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

  export type AnalysisNullableScalarRelationFilter = {
    is?: AnalysisWhereInput | null
    isNot?: AnalysisWhereInput | null
  }

  export type DesignRoomListRelationFilter = {
    every?: DesignRoomWhereInput
    some?: DesignRoomWhereInput
    none?: DesignRoomWhereInput
  }

  export type ShoppingCartItemListRelationFilter = {
    every?: ShoppingCartItemWhereInput
    some?: ShoppingCartItemWhereInput
    none?: ShoppingCartItemWhereInput
  }

  export type FinishScheduleNullableScalarRelationFilter = {
    is?: FinishScheduleWhereInput | null
    isNot?: FinishScheduleWhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type DesignRoomOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ShoppingCartItemOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DesignProjectCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    propertyAddress?: SortOrder
    linkedAnalysisId?: SortOrder
    targetPersona?: SortOrder
    budget?: SortOrder
    metalFinish?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DesignProjectMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    propertyAddress?: SortOrder
    linkedAnalysisId?: SortOrder
    targetPersona?: SortOrder
    budget?: SortOrder
    metalFinish?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DesignProjectMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    name?: SortOrder
    propertyAddress?: SortOrder
    linkedAnalysisId?: SortOrder
    targetPersona?: SortOrder
    budget?: SortOrder
    metalFinish?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type DesignProjectScalarRelationFilter = {
    is?: DesignProjectWhereInput
    isNot?: DesignProjectWhereInput
  }

  export type RoomProductListRelationFilter = {
    every?: RoomProductWhereInput
    some?: RoomProductWhereInput
    none?: RoomProductWhereInput
  }

  export type RoomProductOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DesignRoomCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    roomType?: SortOrder
    name?: SortOrder
    widthFt?: SortOrder
    lengthFt?: SortOrder
    heightFt?: SortOrder
    sqft?: SortOrder
    originalPhotos?: SortOrder
    photoAnalysis?: SortOrder
    renderedImages?: SortOrder
    selectedRender?: SortOrder
    styleNotes?: SortOrder
    generationStatus?: SortOrder
    generationError?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DesignRoomAvgOrderByAggregateInput = {
    widthFt?: SortOrder
    lengthFt?: SortOrder
    heightFt?: SortOrder
    sqft?: SortOrder
    selectedRender?: SortOrder
  }

  export type DesignRoomMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    roomType?: SortOrder
    name?: SortOrder
    widthFt?: SortOrder
    lengthFt?: SortOrder
    heightFt?: SortOrder
    sqft?: SortOrder
    selectedRender?: SortOrder
    styleNotes?: SortOrder
    generationStatus?: SortOrder
    generationError?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DesignRoomMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    roomType?: SortOrder
    name?: SortOrder
    widthFt?: SortOrder
    lengthFt?: SortOrder
    heightFt?: SortOrder
    sqft?: SortOrder
    selectedRender?: SortOrder
    styleNotes?: SortOrder
    generationStatus?: SortOrder
    generationError?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DesignRoomSumOrderByAggregateInput = {
    widthFt?: SortOrder
    lengthFt?: SortOrder
    heightFt?: SortOrder
    sqft?: SortOrder
    selectedRender?: SortOrder
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type DesignRoomScalarRelationFilter = {
    is?: DesignRoomWhereInput
    isNot?: DesignRoomWhereInput
  }

  export type RoomProductCountOrderByAggregateInput = {
    id?: SortOrder
    roomId?: SortOrder
    name?: SortOrder
    category?: SortOrder
    description?: SortOrder
    imageUrl?: SortOrder
    price?: SortOrder
    retailer?: SortOrder
    productUrl?: SortOrder
    sku?: SortOrder
    aiConfidence?: SortOrder
    coordinates?: SortOrder
    matchReason?: SortOrder
    alternatives?: SortOrder
    createdAt?: SortOrder
  }

  export type RoomProductAvgOrderByAggregateInput = {
    price?: SortOrder
    aiConfidence?: SortOrder
  }

  export type RoomProductMaxOrderByAggregateInput = {
    id?: SortOrder
    roomId?: SortOrder
    name?: SortOrder
    category?: SortOrder
    description?: SortOrder
    imageUrl?: SortOrder
    price?: SortOrder
    retailer?: SortOrder
    productUrl?: SortOrder
    sku?: SortOrder
    aiConfidence?: SortOrder
    matchReason?: SortOrder
    createdAt?: SortOrder
  }

  export type RoomProductMinOrderByAggregateInput = {
    id?: SortOrder
    roomId?: SortOrder
    name?: SortOrder
    category?: SortOrder
    description?: SortOrder
    imageUrl?: SortOrder
    price?: SortOrder
    retailer?: SortOrder
    productUrl?: SortOrder
    sku?: SortOrder
    aiConfidence?: SortOrder
    matchReason?: SortOrder
    createdAt?: SortOrder
  }

  export type RoomProductSumOrderByAggregateInput = {
    price?: SortOrder
    aiConfidence?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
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

  export type RoomProductScalarRelationFilter = {
    is?: RoomProductWhereInput
    isNot?: RoomProductWhereInput
  }

  export type ShoppingCartItemProjectIdProductIdCompoundUniqueInput = {
    projectId: string
    productId: string
  }

  export type ShoppingCartItemCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
  }

  export type ShoppingCartItemAvgOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type ShoppingCartItemMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
  }

  export type ShoppingCartItemMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    productId?: SortOrder
    quantity?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
  }

  export type ShoppingCartItemSumOrderByAggregateInput = {
    quantity?: SortOrder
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

  export type FinishScheduleCountOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    paintSpecs?: SortOrder
    flooringSpecs?: SortOrder
    fixtureSpecs?: SortOrder
    metalFinish?: SortOrder
    styleGuide?: SortOrder
    generatedPdfUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FinishScheduleMaxOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    metalFinish?: SortOrder
    styleGuide?: SortOrder
    generatedPdfUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type FinishScheduleMinOrderByAggregateInput = {
    id?: SortOrder
    projectId?: SortOrder
    metalFinish?: SortOrder
    styleGuide?: SortOrder
    generatedPdfUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DesignProjectCreateNestedManyWithoutLinkedAnalysisInput = {
    create?: XOR<DesignProjectCreateWithoutLinkedAnalysisInput, DesignProjectUncheckedCreateWithoutLinkedAnalysisInput> | DesignProjectCreateWithoutLinkedAnalysisInput[] | DesignProjectUncheckedCreateWithoutLinkedAnalysisInput[]
    connectOrCreate?: DesignProjectCreateOrConnectWithoutLinkedAnalysisInput | DesignProjectCreateOrConnectWithoutLinkedAnalysisInput[]
    createMany?: DesignProjectCreateManyLinkedAnalysisInputEnvelope
    connect?: DesignProjectWhereUniqueInput | DesignProjectWhereUniqueInput[]
  }

  export type DesignProjectUncheckedCreateNestedManyWithoutLinkedAnalysisInput = {
    create?: XOR<DesignProjectCreateWithoutLinkedAnalysisInput, DesignProjectUncheckedCreateWithoutLinkedAnalysisInput> | DesignProjectCreateWithoutLinkedAnalysisInput[] | DesignProjectUncheckedCreateWithoutLinkedAnalysisInput[]
    connectOrCreate?: DesignProjectCreateOrConnectWithoutLinkedAnalysisInput | DesignProjectCreateOrConnectWithoutLinkedAnalysisInput[]
    createMany?: DesignProjectCreateManyLinkedAnalysisInputEnvelope
    connect?: DesignProjectWhereUniqueInput | DesignProjectWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type DesignProjectUpdateManyWithoutLinkedAnalysisNestedInput = {
    create?: XOR<DesignProjectCreateWithoutLinkedAnalysisInput, DesignProjectUncheckedCreateWithoutLinkedAnalysisInput> | DesignProjectCreateWithoutLinkedAnalysisInput[] | DesignProjectUncheckedCreateWithoutLinkedAnalysisInput[]
    connectOrCreate?: DesignProjectCreateOrConnectWithoutLinkedAnalysisInput | DesignProjectCreateOrConnectWithoutLinkedAnalysisInput[]
    upsert?: DesignProjectUpsertWithWhereUniqueWithoutLinkedAnalysisInput | DesignProjectUpsertWithWhereUniqueWithoutLinkedAnalysisInput[]
    createMany?: DesignProjectCreateManyLinkedAnalysisInputEnvelope
    set?: DesignProjectWhereUniqueInput | DesignProjectWhereUniqueInput[]
    disconnect?: DesignProjectWhereUniqueInput | DesignProjectWhereUniqueInput[]
    delete?: DesignProjectWhereUniqueInput | DesignProjectWhereUniqueInput[]
    connect?: DesignProjectWhereUniqueInput | DesignProjectWhereUniqueInput[]
    update?: DesignProjectUpdateWithWhereUniqueWithoutLinkedAnalysisInput | DesignProjectUpdateWithWhereUniqueWithoutLinkedAnalysisInput[]
    updateMany?: DesignProjectUpdateManyWithWhereWithoutLinkedAnalysisInput | DesignProjectUpdateManyWithWhereWithoutLinkedAnalysisInput[]
    deleteMany?: DesignProjectScalarWhereInput | DesignProjectScalarWhereInput[]
  }

  export type DesignProjectUncheckedUpdateManyWithoutLinkedAnalysisNestedInput = {
    create?: XOR<DesignProjectCreateWithoutLinkedAnalysisInput, DesignProjectUncheckedCreateWithoutLinkedAnalysisInput> | DesignProjectCreateWithoutLinkedAnalysisInput[] | DesignProjectUncheckedCreateWithoutLinkedAnalysisInput[]
    connectOrCreate?: DesignProjectCreateOrConnectWithoutLinkedAnalysisInput | DesignProjectCreateOrConnectWithoutLinkedAnalysisInput[]
    upsert?: DesignProjectUpsertWithWhereUniqueWithoutLinkedAnalysisInput | DesignProjectUpsertWithWhereUniqueWithoutLinkedAnalysisInput[]
    createMany?: DesignProjectCreateManyLinkedAnalysisInputEnvelope
    set?: DesignProjectWhereUniqueInput | DesignProjectWhereUniqueInput[]
    disconnect?: DesignProjectWhereUniqueInput | DesignProjectWhereUniqueInput[]
    delete?: DesignProjectWhereUniqueInput | DesignProjectWhereUniqueInput[]
    connect?: DesignProjectWhereUniqueInput | DesignProjectWhereUniqueInput[]
    update?: DesignProjectUpdateWithWhereUniqueWithoutLinkedAnalysisInput | DesignProjectUpdateWithWhereUniqueWithoutLinkedAnalysisInput[]
    updateMany?: DesignProjectUpdateManyWithWhereWithoutLinkedAnalysisInput | DesignProjectUpdateManyWithWhereWithoutLinkedAnalysisInput[]
    deleteMany?: DesignProjectScalarWhereInput | DesignProjectScalarWhereInput[]
  }

  export type AnalysisCreateNestedOneWithoutDesignProjectsInput = {
    create?: XOR<AnalysisCreateWithoutDesignProjectsInput, AnalysisUncheckedCreateWithoutDesignProjectsInput>
    connectOrCreate?: AnalysisCreateOrConnectWithoutDesignProjectsInput
    connect?: AnalysisWhereUniqueInput
  }

  export type DesignRoomCreateNestedManyWithoutProjectInput = {
    create?: XOR<DesignRoomCreateWithoutProjectInput, DesignRoomUncheckedCreateWithoutProjectInput> | DesignRoomCreateWithoutProjectInput[] | DesignRoomUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: DesignRoomCreateOrConnectWithoutProjectInput | DesignRoomCreateOrConnectWithoutProjectInput[]
    createMany?: DesignRoomCreateManyProjectInputEnvelope
    connect?: DesignRoomWhereUniqueInput | DesignRoomWhereUniqueInput[]
  }

  export type ShoppingCartItemCreateNestedManyWithoutProjectInput = {
    create?: XOR<ShoppingCartItemCreateWithoutProjectInput, ShoppingCartItemUncheckedCreateWithoutProjectInput> | ShoppingCartItemCreateWithoutProjectInput[] | ShoppingCartItemUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ShoppingCartItemCreateOrConnectWithoutProjectInput | ShoppingCartItemCreateOrConnectWithoutProjectInput[]
    createMany?: ShoppingCartItemCreateManyProjectInputEnvelope
    connect?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
  }

  export type FinishScheduleCreateNestedOneWithoutProjectInput = {
    create?: XOR<FinishScheduleCreateWithoutProjectInput, FinishScheduleUncheckedCreateWithoutProjectInput>
    connectOrCreate?: FinishScheduleCreateOrConnectWithoutProjectInput
    connect?: FinishScheduleWhereUniqueInput
  }

  export type DesignRoomUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<DesignRoomCreateWithoutProjectInput, DesignRoomUncheckedCreateWithoutProjectInput> | DesignRoomCreateWithoutProjectInput[] | DesignRoomUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: DesignRoomCreateOrConnectWithoutProjectInput | DesignRoomCreateOrConnectWithoutProjectInput[]
    createMany?: DesignRoomCreateManyProjectInputEnvelope
    connect?: DesignRoomWhereUniqueInput | DesignRoomWhereUniqueInput[]
  }

  export type ShoppingCartItemUncheckedCreateNestedManyWithoutProjectInput = {
    create?: XOR<ShoppingCartItemCreateWithoutProjectInput, ShoppingCartItemUncheckedCreateWithoutProjectInput> | ShoppingCartItemCreateWithoutProjectInput[] | ShoppingCartItemUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ShoppingCartItemCreateOrConnectWithoutProjectInput | ShoppingCartItemCreateOrConnectWithoutProjectInput[]
    createMany?: ShoppingCartItemCreateManyProjectInputEnvelope
    connect?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
  }

  export type FinishScheduleUncheckedCreateNestedOneWithoutProjectInput = {
    create?: XOR<FinishScheduleCreateWithoutProjectInput, FinishScheduleUncheckedCreateWithoutProjectInput>
    connectOrCreate?: FinishScheduleCreateOrConnectWithoutProjectInput
    connect?: FinishScheduleWhereUniqueInput
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type AnalysisUpdateOneWithoutDesignProjectsNestedInput = {
    create?: XOR<AnalysisCreateWithoutDesignProjectsInput, AnalysisUncheckedCreateWithoutDesignProjectsInput>
    connectOrCreate?: AnalysisCreateOrConnectWithoutDesignProjectsInput
    upsert?: AnalysisUpsertWithoutDesignProjectsInput
    disconnect?: AnalysisWhereInput | boolean
    delete?: AnalysisWhereInput | boolean
    connect?: AnalysisWhereUniqueInput
    update?: XOR<XOR<AnalysisUpdateToOneWithWhereWithoutDesignProjectsInput, AnalysisUpdateWithoutDesignProjectsInput>, AnalysisUncheckedUpdateWithoutDesignProjectsInput>
  }

  export type DesignRoomUpdateManyWithoutProjectNestedInput = {
    create?: XOR<DesignRoomCreateWithoutProjectInput, DesignRoomUncheckedCreateWithoutProjectInput> | DesignRoomCreateWithoutProjectInput[] | DesignRoomUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: DesignRoomCreateOrConnectWithoutProjectInput | DesignRoomCreateOrConnectWithoutProjectInput[]
    upsert?: DesignRoomUpsertWithWhereUniqueWithoutProjectInput | DesignRoomUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: DesignRoomCreateManyProjectInputEnvelope
    set?: DesignRoomWhereUniqueInput | DesignRoomWhereUniqueInput[]
    disconnect?: DesignRoomWhereUniqueInput | DesignRoomWhereUniqueInput[]
    delete?: DesignRoomWhereUniqueInput | DesignRoomWhereUniqueInput[]
    connect?: DesignRoomWhereUniqueInput | DesignRoomWhereUniqueInput[]
    update?: DesignRoomUpdateWithWhereUniqueWithoutProjectInput | DesignRoomUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: DesignRoomUpdateManyWithWhereWithoutProjectInput | DesignRoomUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: DesignRoomScalarWhereInput | DesignRoomScalarWhereInput[]
  }

  export type ShoppingCartItemUpdateManyWithoutProjectNestedInput = {
    create?: XOR<ShoppingCartItemCreateWithoutProjectInput, ShoppingCartItemUncheckedCreateWithoutProjectInput> | ShoppingCartItemCreateWithoutProjectInput[] | ShoppingCartItemUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ShoppingCartItemCreateOrConnectWithoutProjectInput | ShoppingCartItemCreateOrConnectWithoutProjectInput[]
    upsert?: ShoppingCartItemUpsertWithWhereUniqueWithoutProjectInput | ShoppingCartItemUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: ShoppingCartItemCreateManyProjectInputEnvelope
    set?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
    disconnect?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
    delete?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
    connect?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
    update?: ShoppingCartItemUpdateWithWhereUniqueWithoutProjectInput | ShoppingCartItemUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: ShoppingCartItemUpdateManyWithWhereWithoutProjectInput | ShoppingCartItemUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: ShoppingCartItemScalarWhereInput | ShoppingCartItemScalarWhereInput[]
  }

  export type FinishScheduleUpdateOneWithoutProjectNestedInput = {
    create?: XOR<FinishScheduleCreateWithoutProjectInput, FinishScheduleUncheckedCreateWithoutProjectInput>
    connectOrCreate?: FinishScheduleCreateOrConnectWithoutProjectInput
    upsert?: FinishScheduleUpsertWithoutProjectInput
    disconnect?: FinishScheduleWhereInput | boolean
    delete?: FinishScheduleWhereInput | boolean
    connect?: FinishScheduleWhereUniqueInput
    update?: XOR<XOR<FinishScheduleUpdateToOneWithWhereWithoutProjectInput, FinishScheduleUpdateWithoutProjectInput>, FinishScheduleUncheckedUpdateWithoutProjectInput>
  }

  export type DesignRoomUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<DesignRoomCreateWithoutProjectInput, DesignRoomUncheckedCreateWithoutProjectInput> | DesignRoomCreateWithoutProjectInput[] | DesignRoomUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: DesignRoomCreateOrConnectWithoutProjectInput | DesignRoomCreateOrConnectWithoutProjectInput[]
    upsert?: DesignRoomUpsertWithWhereUniqueWithoutProjectInput | DesignRoomUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: DesignRoomCreateManyProjectInputEnvelope
    set?: DesignRoomWhereUniqueInput | DesignRoomWhereUniqueInput[]
    disconnect?: DesignRoomWhereUniqueInput | DesignRoomWhereUniqueInput[]
    delete?: DesignRoomWhereUniqueInput | DesignRoomWhereUniqueInput[]
    connect?: DesignRoomWhereUniqueInput | DesignRoomWhereUniqueInput[]
    update?: DesignRoomUpdateWithWhereUniqueWithoutProjectInput | DesignRoomUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: DesignRoomUpdateManyWithWhereWithoutProjectInput | DesignRoomUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: DesignRoomScalarWhereInput | DesignRoomScalarWhereInput[]
  }

  export type ShoppingCartItemUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: XOR<ShoppingCartItemCreateWithoutProjectInput, ShoppingCartItemUncheckedCreateWithoutProjectInput> | ShoppingCartItemCreateWithoutProjectInput[] | ShoppingCartItemUncheckedCreateWithoutProjectInput[]
    connectOrCreate?: ShoppingCartItemCreateOrConnectWithoutProjectInput | ShoppingCartItemCreateOrConnectWithoutProjectInput[]
    upsert?: ShoppingCartItemUpsertWithWhereUniqueWithoutProjectInput | ShoppingCartItemUpsertWithWhereUniqueWithoutProjectInput[]
    createMany?: ShoppingCartItemCreateManyProjectInputEnvelope
    set?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
    disconnect?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
    delete?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
    connect?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
    update?: ShoppingCartItemUpdateWithWhereUniqueWithoutProjectInput | ShoppingCartItemUpdateWithWhereUniqueWithoutProjectInput[]
    updateMany?: ShoppingCartItemUpdateManyWithWhereWithoutProjectInput | ShoppingCartItemUpdateManyWithWhereWithoutProjectInput[]
    deleteMany?: ShoppingCartItemScalarWhereInput | ShoppingCartItemScalarWhereInput[]
  }

  export type FinishScheduleUncheckedUpdateOneWithoutProjectNestedInput = {
    create?: XOR<FinishScheduleCreateWithoutProjectInput, FinishScheduleUncheckedCreateWithoutProjectInput>
    connectOrCreate?: FinishScheduleCreateOrConnectWithoutProjectInput
    upsert?: FinishScheduleUpsertWithoutProjectInput
    disconnect?: FinishScheduleWhereInput | boolean
    delete?: FinishScheduleWhereInput | boolean
    connect?: FinishScheduleWhereUniqueInput
    update?: XOR<XOR<FinishScheduleUpdateToOneWithWhereWithoutProjectInput, FinishScheduleUpdateWithoutProjectInput>, FinishScheduleUncheckedUpdateWithoutProjectInput>
  }

  export type DesignProjectCreateNestedOneWithoutRoomsInput = {
    create?: XOR<DesignProjectCreateWithoutRoomsInput, DesignProjectUncheckedCreateWithoutRoomsInput>
    connectOrCreate?: DesignProjectCreateOrConnectWithoutRoomsInput
    connect?: DesignProjectWhereUniqueInput
  }

  export type RoomProductCreateNestedManyWithoutRoomInput = {
    create?: XOR<RoomProductCreateWithoutRoomInput, RoomProductUncheckedCreateWithoutRoomInput> | RoomProductCreateWithoutRoomInput[] | RoomProductUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: RoomProductCreateOrConnectWithoutRoomInput | RoomProductCreateOrConnectWithoutRoomInput[]
    createMany?: RoomProductCreateManyRoomInputEnvelope
    connect?: RoomProductWhereUniqueInput | RoomProductWhereUniqueInput[]
  }

  export type RoomProductUncheckedCreateNestedManyWithoutRoomInput = {
    create?: XOR<RoomProductCreateWithoutRoomInput, RoomProductUncheckedCreateWithoutRoomInput> | RoomProductCreateWithoutRoomInput[] | RoomProductUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: RoomProductCreateOrConnectWithoutRoomInput | RoomProductCreateOrConnectWithoutRoomInput[]
    createMany?: RoomProductCreateManyRoomInputEnvelope
    connect?: RoomProductWhereUniqueInput | RoomProductWhereUniqueInput[]
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DesignProjectUpdateOneRequiredWithoutRoomsNestedInput = {
    create?: XOR<DesignProjectCreateWithoutRoomsInput, DesignProjectUncheckedCreateWithoutRoomsInput>
    connectOrCreate?: DesignProjectCreateOrConnectWithoutRoomsInput
    upsert?: DesignProjectUpsertWithoutRoomsInput
    connect?: DesignProjectWhereUniqueInput
    update?: XOR<XOR<DesignProjectUpdateToOneWithWhereWithoutRoomsInput, DesignProjectUpdateWithoutRoomsInput>, DesignProjectUncheckedUpdateWithoutRoomsInput>
  }

  export type RoomProductUpdateManyWithoutRoomNestedInput = {
    create?: XOR<RoomProductCreateWithoutRoomInput, RoomProductUncheckedCreateWithoutRoomInput> | RoomProductCreateWithoutRoomInput[] | RoomProductUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: RoomProductCreateOrConnectWithoutRoomInput | RoomProductCreateOrConnectWithoutRoomInput[]
    upsert?: RoomProductUpsertWithWhereUniqueWithoutRoomInput | RoomProductUpsertWithWhereUniqueWithoutRoomInput[]
    createMany?: RoomProductCreateManyRoomInputEnvelope
    set?: RoomProductWhereUniqueInput | RoomProductWhereUniqueInput[]
    disconnect?: RoomProductWhereUniqueInput | RoomProductWhereUniqueInput[]
    delete?: RoomProductWhereUniqueInput | RoomProductWhereUniqueInput[]
    connect?: RoomProductWhereUniqueInput | RoomProductWhereUniqueInput[]
    update?: RoomProductUpdateWithWhereUniqueWithoutRoomInput | RoomProductUpdateWithWhereUniqueWithoutRoomInput[]
    updateMany?: RoomProductUpdateManyWithWhereWithoutRoomInput | RoomProductUpdateManyWithWhereWithoutRoomInput[]
    deleteMany?: RoomProductScalarWhereInput | RoomProductScalarWhereInput[]
  }

  export type RoomProductUncheckedUpdateManyWithoutRoomNestedInput = {
    create?: XOR<RoomProductCreateWithoutRoomInput, RoomProductUncheckedCreateWithoutRoomInput> | RoomProductCreateWithoutRoomInput[] | RoomProductUncheckedCreateWithoutRoomInput[]
    connectOrCreate?: RoomProductCreateOrConnectWithoutRoomInput | RoomProductCreateOrConnectWithoutRoomInput[]
    upsert?: RoomProductUpsertWithWhereUniqueWithoutRoomInput | RoomProductUpsertWithWhereUniqueWithoutRoomInput[]
    createMany?: RoomProductCreateManyRoomInputEnvelope
    set?: RoomProductWhereUniqueInput | RoomProductWhereUniqueInput[]
    disconnect?: RoomProductWhereUniqueInput | RoomProductWhereUniqueInput[]
    delete?: RoomProductWhereUniqueInput | RoomProductWhereUniqueInput[]
    connect?: RoomProductWhereUniqueInput | RoomProductWhereUniqueInput[]
    update?: RoomProductUpdateWithWhereUniqueWithoutRoomInput | RoomProductUpdateWithWhereUniqueWithoutRoomInput[]
    updateMany?: RoomProductUpdateManyWithWhereWithoutRoomInput | RoomProductUpdateManyWithWhereWithoutRoomInput[]
    deleteMany?: RoomProductScalarWhereInput | RoomProductScalarWhereInput[]
  }

  export type DesignRoomCreateNestedOneWithoutProductsInput = {
    create?: XOR<DesignRoomCreateWithoutProductsInput, DesignRoomUncheckedCreateWithoutProductsInput>
    connectOrCreate?: DesignRoomCreateOrConnectWithoutProductsInput
    connect?: DesignRoomWhereUniqueInput
  }

  export type ShoppingCartItemCreateNestedManyWithoutProductInput = {
    create?: XOR<ShoppingCartItemCreateWithoutProductInput, ShoppingCartItemUncheckedCreateWithoutProductInput> | ShoppingCartItemCreateWithoutProductInput[] | ShoppingCartItemUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ShoppingCartItemCreateOrConnectWithoutProductInput | ShoppingCartItemCreateOrConnectWithoutProductInput[]
    createMany?: ShoppingCartItemCreateManyProductInputEnvelope
    connect?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
  }

  export type ShoppingCartItemUncheckedCreateNestedManyWithoutProductInput = {
    create?: XOR<ShoppingCartItemCreateWithoutProductInput, ShoppingCartItemUncheckedCreateWithoutProductInput> | ShoppingCartItemCreateWithoutProductInput[] | ShoppingCartItemUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ShoppingCartItemCreateOrConnectWithoutProductInput | ShoppingCartItemCreateOrConnectWithoutProductInput[]
    createMany?: ShoppingCartItemCreateManyProductInputEnvelope
    connect?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DesignRoomUpdateOneRequiredWithoutProductsNestedInput = {
    create?: XOR<DesignRoomCreateWithoutProductsInput, DesignRoomUncheckedCreateWithoutProductsInput>
    connectOrCreate?: DesignRoomCreateOrConnectWithoutProductsInput
    upsert?: DesignRoomUpsertWithoutProductsInput
    connect?: DesignRoomWhereUniqueInput
    update?: XOR<XOR<DesignRoomUpdateToOneWithWhereWithoutProductsInput, DesignRoomUpdateWithoutProductsInput>, DesignRoomUncheckedUpdateWithoutProductsInput>
  }

  export type ShoppingCartItemUpdateManyWithoutProductNestedInput = {
    create?: XOR<ShoppingCartItemCreateWithoutProductInput, ShoppingCartItemUncheckedCreateWithoutProductInput> | ShoppingCartItemCreateWithoutProductInput[] | ShoppingCartItemUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ShoppingCartItemCreateOrConnectWithoutProductInput | ShoppingCartItemCreateOrConnectWithoutProductInput[]
    upsert?: ShoppingCartItemUpsertWithWhereUniqueWithoutProductInput | ShoppingCartItemUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ShoppingCartItemCreateManyProductInputEnvelope
    set?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
    disconnect?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
    delete?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
    connect?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
    update?: ShoppingCartItemUpdateWithWhereUniqueWithoutProductInput | ShoppingCartItemUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ShoppingCartItemUpdateManyWithWhereWithoutProductInput | ShoppingCartItemUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ShoppingCartItemScalarWhereInput | ShoppingCartItemScalarWhereInput[]
  }

  export type ShoppingCartItemUncheckedUpdateManyWithoutProductNestedInput = {
    create?: XOR<ShoppingCartItemCreateWithoutProductInput, ShoppingCartItemUncheckedCreateWithoutProductInput> | ShoppingCartItemCreateWithoutProductInput[] | ShoppingCartItemUncheckedCreateWithoutProductInput[]
    connectOrCreate?: ShoppingCartItemCreateOrConnectWithoutProductInput | ShoppingCartItemCreateOrConnectWithoutProductInput[]
    upsert?: ShoppingCartItemUpsertWithWhereUniqueWithoutProductInput | ShoppingCartItemUpsertWithWhereUniqueWithoutProductInput[]
    createMany?: ShoppingCartItemCreateManyProductInputEnvelope
    set?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
    disconnect?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
    delete?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
    connect?: ShoppingCartItemWhereUniqueInput | ShoppingCartItemWhereUniqueInput[]
    update?: ShoppingCartItemUpdateWithWhereUniqueWithoutProductInput | ShoppingCartItemUpdateWithWhereUniqueWithoutProductInput[]
    updateMany?: ShoppingCartItemUpdateManyWithWhereWithoutProductInput | ShoppingCartItemUpdateManyWithWhereWithoutProductInput[]
    deleteMany?: ShoppingCartItemScalarWhereInput | ShoppingCartItemScalarWhereInput[]
  }

  export type DesignProjectCreateNestedOneWithoutCartItemsInput = {
    create?: XOR<DesignProjectCreateWithoutCartItemsInput, DesignProjectUncheckedCreateWithoutCartItemsInput>
    connectOrCreate?: DesignProjectCreateOrConnectWithoutCartItemsInput
    connect?: DesignProjectWhereUniqueInput
  }

  export type RoomProductCreateNestedOneWithoutCartItemsInput = {
    create?: XOR<RoomProductCreateWithoutCartItemsInput, RoomProductUncheckedCreateWithoutCartItemsInput>
    connectOrCreate?: RoomProductCreateOrConnectWithoutCartItemsInput
    connect?: RoomProductWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DesignProjectUpdateOneRequiredWithoutCartItemsNestedInput = {
    create?: XOR<DesignProjectCreateWithoutCartItemsInput, DesignProjectUncheckedCreateWithoutCartItemsInput>
    connectOrCreate?: DesignProjectCreateOrConnectWithoutCartItemsInput
    upsert?: DesignProjectUpsertWithoutCartItemsInput
    connect?: DesignProjectWhereUniqueInput
    update?: XOR<XOR<DesignProjectUpdateToOneWithWhereWithoutCartItemsInput, DesignProjectUpdateWithoutCartItemsInput>, DesignProjectUncheckedUpdateWithoutCartItemsInput>
  }

  export type RoomProductUpdateOneRequiredWithoutCartItemsNestedInput = {
    create?: XOR<RoomProductCreateWithoutCartItemsInput, RoomProductUncheckedCreateWithoutCartItemsInput>
    connectOrCreate?: RoomProductCreateOrConnectWithoutCartItemsInput
    upsert?: RoomProductUpsertWithoutCartItemsInput
    connect?: RoomProductWhereUniqueInput
    update?: XOR<XOR<RoomProductUpdateToOneWithWhereWithoutCartItemsInput, RoomProductUpdateWithoutCartItemsInput>, RoomProductUncheckedUpdateWithoutCartItemsInput>
  }

  export type DesignProjectCreateNestedOneWithoutFinishScheduleInput = {
    create?: XOR<DesignProjectCreateWithoutFinishScheduleInput, DesignProjectUncheckedCreateWithoutFinishScheduleInput>
    connectOrCreate?: DesignProjectCreateOrConnectWithoutFinishScheduleInput
    connect?: DesignProjectWhereUniqueInput
  }

  export type DesignProjectUpdateOneRequiredWithoutFinishScheduleNestedInput = {
    create?: XOR<DesignProjectCreateWithoutFinishScheduleInput, DesignProjectUncheckedCreateWithoutFinishScheduleInput>
    connectOrCreate?: DesignProjectCreateOrConnectWithoutFinishScheduleInput
    upsert?: DesignProjectUpsertWithoutFinishScheduleInput
    connect?: DesignProjectWhereUniqueInput
    update?: XOR<XOR<DesignProjectUpdateToOneWithWhereWithoutFinishScheduleInput, DesignProjectUpdateWithoutFinishScheduleInput>, DesignProjectUncheckedUpdateWithoutFinishScheduleInput>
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
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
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

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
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

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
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

  export type DesignProjectCreateWithoutLinkedAnalysisInput = {
    id?: string
    userId?: string | null
    name: string
    propertyAddress?: string | null
    targetPersona: string
    budget: string
    metalFinish?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    rooms?: DesignRoomCreateNestedManyWithoutProjectInput
    cartItems?: ShoppingCartItemCreateNestedManyWithoutProjectInput
    finishSchedule?: FinishScheduleCreateNestedOneWithoutProjectInput
  }

  export type DesignProjectUncheckedCreateWithoutLinkedAnalysisInput = {
    id?: string
    userId?: string | null
    name: string
    propertyAddress?: string | null
    targetPersona: string
    budget: string
    metalFinish?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    rooms?: DesignRoomUncheckedCreateNestedManyWithoutProjectInput
    cartItems?: ShoppingCartItemUncheckedCreateNestedManyWithoutProjectInput
    finishSchedule?: FinishScheduleUncheckedCreateNestedOneWithoutProjectInput
  }

  export type DesignProjectCreateOrConnectWithoutLinkedAnalysisInput = {
    where: DesignProjectWhereUniqueInput
    create: XOR<DesignProjectCreateWithoutLinkedAnalysisInput, DesignProjectUncheckedCreateWithoutLinkedAnalysisInput>
  }

  export type DesignProjectCreateManyLinkedAnalysisInputEnvelope = {
    data: DesignProjectCreateManyLinkedAnalysisInput | DesignProjectCreateManyLinkedAnalysisInput[]
    skipDuplicates?: boolean
  }

  export type DesignProjectUpsertWithWhereUniqueWithoutLinkedAnalysisInput = {
    where: DesignProjectWhereUniqueInput
    update: XOR<DesignProjectUpdateWithoutLinkedAnalysisInput, DesignProjectUncheckedUpdateWithoutLinkedAnalysisInput>
    create: XOR<DesignProjectCreateWithoutLinkedAnalysisInput, DesignProjectUncheckedCreateWithoutLinkedAnalysisInput>
  }

  export type DesignProjectUpdateWithWhereUniqueWithoutLinkedAnalysisInput = {
    where: DesignProjectWhereUniqueInput
    data: XOR<DesignProjectUpdateWithoutLinkedAnalysisInput, DesignProjectUncheckedUpdateWithoutLinkedAnalysisInput>
  }

  export type DesignProjectUpdateManyWithWhereWithoutLinkedAnalysisInput = {
    where: DesignProjectScalarWhereInput
    data: XOR<DesignProjectUpdateManyMutationInput, DesignProjectUncheckedUpdateManyWithoutLinkedAnalysisInput>
  }

  export type DesignProjectScalarWhereInput = {
    AND?: DesignProjectScalarWhereInput | DesignProjectScalarWhereInput[]
    OR?: DesignProjectScalarWhereInput[]
    NOT?: DesignProjectScalarWhereInput | DesignProjectScalarWhereInput[]
    id?: StringFilter<"DesignProject"> | string
    userId?: StringNullableFilter<"DesignProject"> | string | null
    name?: StringFilter<"DesignProject"> | string
    propertyAddress?: StringNullableFilter<"DesignProject"> | string | null
    linkedAnalysisId?: StringNullableFilter<"DesignProject"> | string | null
    targetPersona?: StringFilter<"DesignProject"> | string
    budget?: StringFilter<"DesignProject"> | string
    metalFinish?: StringFilter<"DesignProject"> | string
    status?: StringFilter<"DesignProject"> | string
    createdAt?: DateTimeFilter<"DesignProject"> | Date | string
    updatedAt?: DateTimeFilter<"DesignProject"> | Date | string
  }

  export type AnalysisCreateWithoutDesignProjectsInput = {
    id?: string
    address: string
    propertyData: JsonNullValueInput | InputJsonValue
    yieldCalculations: JsonNullValueInput | InputJsonValue
    riskAssessment: JsonNullValueInput | InputJsonValue
    calculatorInputs: JsonNullValueInput | InputJsonValue
    verdict: string
    verdictReason: string
    shareId: string
    createdAt?: Date | string
  }

  export type AnalysisUncheckedCreateWithoutDesignProjectsInput = {
    id?: string
    address: string
    propertyData: JsonNullValueInput | InputJsonValue
    yieldCalculations: JsonNullValueInput | InputJsonValue
    riskAssessment: JsonNullValueInput | InputJsonValue
    calculatorInputs: JsonNullValueInput | InputJsonValue
    verdict: string
    verdictReason: string
    shareId: string
    createdAt?: Date | string
  }

  export type AnalysisCreateOrConnectWithoutDesignProjectsInput = {
    where: AnalysisWhereUniqueInput
    create: XOR<AnalysisCreateWithoutDesignProjectsInput, AnalysisUncheckedCreateWithoutDesignProjectsInput>
  }

  export type DesignRoomCreateWithoutProjectInput = {
    id?: string
    roomType: string
    name: string
    widthFt?: number | null
    lengthFt?: number | null
    heightFt?: number | null
    sqft?: number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: number | null
    styleNotes?: string | null
    generationStatus?: string
    generationError?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: RoomProductCreateNestedManyWithoutRoomInput
  }

  export type DesignRoomUncheckedCreateWithoutProjectInput = {
    id?: string
    roomType: string
    name: string
    widthFt?: number | null
    lengthFt?: number | null
    heightFt?: number | null
    sqft?: number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: number | null
    styleNotes?: string | null
    generationStatus?: string
    generationError?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    products?: RoomProductUncheckedCreateNestedManyWithoutRoomInput
  }

  export type DesignRoomCreateOrConnectWithoutProjectInput = {
    where: DesignRoomWhereUniqueInput
    create: XOR<DesignRoomCreateWithoutProjectInput, DesignRoomUncheckedCreateWithoutProjectInput>
  }

  export type DesignRoomCreateManyProjectInputEnvelope = {
    data: DesignRoomCreateManyProjectInput | DesignRoomCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type ShoppingCartItemCreateWithoutProjectInput = {
    id?: string
    quantity?: number
    notes?: string | null
    createdAt?: Date | string
    product: RoomProductCreateNestedOneWithoutCartItemsInput
  }

  export type ShoppingCartItemUncheckedCreateWithoutProjectInput = {
    id?: string
    productId: string
    quantity?: number
    notes?: string | null
    createdAt?: Date | string
  }

  export type ShoppingCartItemCreateOrConnectWithoutProjectInput = {
    where: ShoppingCartItemWhereUniqueInput
    create: XOR<ShoppingCartItemCreateWithoutProjectInput, ShoppingCartItemUncheckedCreateWithoutProjectInput>
  }

  export type ShoppingCartItemCreateManyProjectInputEnvelope = {
    data: ShoppingCartItemCreateManyProjectInput | ShoppingCartItemCreateManyProjectInput[]
    skipDuplicates?: boolean
  }

  export type FinishScheduleCreateWithoutProjectInput = {
    id?: string
    paintSpecs?: JsonNullValueInput | InputJsonValue
    flooringSpecs?: JsonNullValueInput | InputJsonValue
    fixtureSpecs?: JsonNullValueInput | InputJsonValue
    metalFinish: string
    styleGuide?: string | null
    generatedPdfUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FinishScheduleUncheckedCreateWithoutProjectInput = {
    id?: string
    paintSpecs?: JsonNullValueInput | InputJsonValue
    flooringSpecs?: JsonNullValueInput | InputJsonValue
    fixtureSpecs?: JsonNullValueInput | InputJsonValue
    metalFinish: string
    styleGuide?: string | null
    generatedPdfUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type FinishScheduleCreateOrConnectWithoutProjectInput = {
    where: FinishScheduleWhereUniqueInput
    create: XOR<FinishScheduleCreateWithoutProjectInput, FinishScheduleUncheckedCreateWithoutProjectInput>
  }

  export type AnalysisUpsertWithoutDesignProjectsInput = {
    update: XOR<AnalysisUpdateWithoutDesignProjectsInput, AnalysisUncheckedUpdateWithoutDesignProjectsInput>
    create: XOR<AnalysisCreateWithoutDesignProjectsInput, AnalysisUncheckedCreateWithoutDesignProjectsInput>
    where?: AnalysisWhereInput
  }

  export type AnalysisUpdateToOneWithWhereWithoutDesignProjectsInput = {
    where?: AnalysisWhereInput
    data: XOR<AnalysisUpdateWithoutDesignProjectsInput, AnalysisUncheckedUpdateWithoutDesignProjectsInput>
  }

  export type AnalysisUpdateWithoutDesignProjectsInput = {
    id?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    propertyData?: JsonNullValueInput | InputJsonValue
    yieldCalculations?: JsonNullValueInput | InputJsonValue
    riskAssessment?: JsonNullValueInput | InputJsonValue
    calculatorInputs?: JsonNullValueInput | InputJsonValue
    verdict?: StringFieldUpdateOperationsInput | string
    verdictReason?: StringFieldUpdateOperationsInput | string
    shareId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnalysisUncheckedUpdateWithoutDesignProjectsInput = {
    id?: StringFieldUpdateOperationsInput | string
    address?: StringFieldUpdateOperationsInput | string
    propertyData?: JsonNullValueInput | InputJsonValue
    yieldCalculations?: JsonNullValueInput | InputJsonValue
    riskAssessment?: JsonNullValueInput | InputJsonValue
    calculatorInputs?: JsonNullValueInput | InputJsonValue
    verdict?: StringFieldUpdateOperationsInput | string
    verdictReason?: StringFieldUpdateOperationsInput | string
    shareId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DesignRoomUpsertWithWhereUniqueWithoutProjectInput = {
    where: DesignRoomWhereUniqueInput
    update: XOR<DesignRoomUpdateWithoutProjectInput, DesignRoomUncheckedUpdateWithoutProjectInput>
    create: XOR<DesignRoomCreateWithoutProjectInput, DesignRoomUncheckedCreateWithoutProjectInput>
  }

  export type DesignRoomUpdateWithWhereUniqueWithoutProjectInput = {
    where: DesignRoomWhereUniqueInput
    data: XOR<DesignRoomUpdateWithoutProjectInput, DesignRoomUncheckedUpdateWithoutProjectInput>
  }

  export type DesignRoomUpdateManyWithWhereWithoutProjectInput = {
    where: DesignRoomScalarWhereInput
    data: XOR<DesignRoomUpdateManyMutationInput, DesignRoomUncheckedUpdateManyWithoutProjectInput>
  }

  export type DesignRoomScalarWhereInput = {
    AND?: DesignRoomScalarWhereInput | DesignRoomScalarWhereInput[]
    OR?: DesignRoomScalarWhereInput[]
    NOT?: DesignRoomScalarWhereInput | DesignRoomScalarWhereInput[]
    id?: StringFilter<"DesignRoom"> | string
    projectId?: StringFilter<"DesignRoom"> | string
    roomType?: StringFilter<"DesignRoom"> | string
    name?: StringFilter<"DesignRoom"> | string
    widthFt?: FloatNullableFilter<"DesignRoom"> | number | null
    lengthFt?: FloatNullableFilter<"DesignRoom"> | number | null
    heightFt?: FloatNullableFilter<"DesignRoom"> | number | null
    sqft?: FloatNullableFilter<"DesignRoom"> | number | null
    originalPhotos?: JsonFilter<"DesignRoom">
    photoAnalysis?: JsonNullableFilter<"DesignRoom">
    renderedImages?: JsonNullableFilter<"DesignRoom">
    selectedRender?: IntNullableFilter<"DesignRoom"> | number | null
    styleNotes?: StringNullableFilter<"DesignRoom"> | string | null
    generationStatus?: StringFilter<"DesignRoom"> | string
    generationError?: StringNullableFilter<"DesignRoom"> | string | null
    createdAt?: DateTimeFilter<"DesignRoom"> | Date | string
    updatedAt?: DateTimeFilter<"DesignRoom"> | Date | string
  }

  export type ShoppingCartItemUpsertWithWhereUniqueWithoutProjectInput = {
    where: ShoppingCartItemWhereUniqueInput
    update: XOR<ShoppingCartItemUpdateWithoutProjectInput, ShoppingCartItemUncheckedUpdateWithoutProjectInput>
    create: XOR<ShoppingCartItemCreateWithoutProjectInput, ShoppingCartItemUncheckedCreateWithoutProjectInput>
  }

  export type ShoppingCartItemUpdateWithWhereUniqueWithoutProjectInput = {
    where: ShoppingCartItemWhereUniqueInput
    data: XOR<ShoppingCartItemUpdateWithoutProjectInput, ShoppingCartItemUncheckedUpdateWithoutProjectInput>
  }

  export type ShoppingCartItemUpdateManyWithWhereWithoutProjectInput = {
    where: ShoppingCartItemScalarWhereInput
    data: XOR<ShoppingCartItemUpdateManyMutationInput, ShoppingCartItemUncheckedUpdateManyWithoutProjectInput>
  }

  export type ShoppingCartItemScalarWhereInput = {
    AND?: ShoppingCartItemScalarWhereInput | ShoppingCartItemScalarWhereInput[]
    OR?: ShoppingCartItemScalarWhereInput[]
    NOT?: ShoppingCartItemScalarWhereInput | ShoppingCartItemScalarWhereInput[]
    id?: StringFilter<"ShoppingCartItem"> | string
    projectId?: StringFilter<"ShoppingCartItem"> | string
    productId?: StringFilter<"ShoppingCartItem"> | string
    quantity?: IntFilter<"ShoppingCartItem"> | number
    notes?: StringNullableFilter<"ShoppingCartItem"> | string | null
    createdAt?: DateTimeFilter<"ShoppingCartItem"> | Date | string
  }

  export type FinishScheduleUpsertWithoutProjectInput = {
    update: XOR<FinishScheduleUpdateWithoutProjectInput, FinishScheduleUncheckedUpdateWithoutProjectInput>
    create: XOR<FinishScheduleCreateWithoutProjectInput, FinishScheduleUncheckedCreateWithoutProjectInput>
    where?: FinishScheduleWhereInput
  }

  export type FinishScheduleUpdateToOneWithWhereWithoutProjectInput = {
    where?: FinishScheduleWhereInput
    data: XOR<FinishScheduleUpdateWithoutProjectInput, FinishScheduleUncheckedUpdateWithoutProjectInput>
  }

  export type FinishScheduleUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    paintSpecs?: JsonNullValueInput | InputJsonValue
    flooringSpecs?: JsonNullValueInput | InputJsonValue
    fixtureSpecs?: JsonNullValueInput | InputJsonValue
    metalFinish?: StringFieldUpdateOperationsInput | string
    styleGuide?: NullableStringFieldUpdateOperationsInput | string | null
    generatedPdfUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FinishScheduleUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    paintSpecs?: JsonNullValueInput | InputJsonValue
    flooringSpecs?: JsonNullValueInput | InputJsonValue
    fixtureSpecs?: JsonNullValueInput | InputJsonValue
    metalFinish?: StringFieldUpdateOperationsInput | string
    styleGuide?: NullableStringFieldUpdateOperationsInput | string | null
    generatedPdfUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DesignProjectCreateWithoutRoomsInput = {
    id?: string
    userId?: string | null
    name: string
    propertyAddress?: string | null
    targetPersona: string
    budget: string
    metalFinish?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    linkedAnalysis?: AnalysisCreateNestedOneWithoutDesignProjectsInput
    cartItems?: ShoppingCartItemCreateNestedManyWithoutProjectInput
    finishSchedule?: FinishScheduleCreateNestedOneWithoutProjectInput
  }

  export type DesignProjectUncheckedCreateWithoutRoomsInput = {
    id?: string
    userId?: string | null
    name: string
    propertyAddress?: string | null
    linkedAnalysisId?: string | null
    targetPersona: string
    budget: string
    metalFinish?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    cartItems?: ShoppingCartItemUncheckedCreateNestedManyWithoutProjectInput
    finishSchedule?: FinishScheduleUncheckedCreateNestedOneWithoutProjectInput
  }

  export type DesignProjectCreateOrConnectWithoutRoomsInput = {
    where: DesignProjectWhereUniqueInput
    create: XOR<DesignProjectCreateWithoutRoomsInput, DesignProjectUncheckedCreateWithoutRoomsInput>
  }

  export type RoomProductCreateWithoutRoomInput = {
    id?: string
    name: string
    category: string
    description?: string | null
    imageUrl?: string | null
    price: number
    retailer: string
    productUrl: string
    sku?: string | null
    aiConfidence?: number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    cartItems?: ShoppingCartItemCreateNestedManyWithoutProductInput
  }

  export type RoomProductUncheckedCreateWithoutRoomInput = {
    id?: string
    name: string
    category: string
    description?: string | null
    imageUrl?: string | null
    price: number
    retailer: string
    productUrl: string
    sku?: string | null
    aiConfidence?: number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    cartItems?: ShoppingCartItemUncheckedCreateNestedManyWithoutProductInput
  }

  export type RoomProductCreateOrConnectWithoutRoomInput = {
    where: RoomProductWhereUniqueInput
    create: XOR<RoomProductCreateWithoutRoomInput, RoomProductUncheckedCreateWithoutRoomInput>
  }

  export type RoomProductCreateManyRoomInputEnvelope = {
    data: RoomProductCreateManyRoomInput | RoomProductCreateManyRoomInput[]
    skipDuplicates?: boolean
  }

  export type DesignProjectUpsertWithoutRoomsInput = {
    update: XOR<DesignProjectUpdateWithoutRoomsInput, DesignProjectUncheckedUpdateWithoutRoomsInput>
    create: XOR<DesignProjectCreateWithoutRoomsInput, DesignProjectUncheckedCreateWithoutRoomsInput>
    where?: DesignProjectWhereInput
  }

  export type DesignProjectUpdateToOneWithWhereWithoutRoomsInput = {
    where?: DesignProjectWhereInput
    data: XOR<DesignProjectUpdateWithoutRoomsInput, DesignProjectUncheckedUpdateWithoutRoomsInput>
  }

  export type DesignProjectUpdateWithoutRoomsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    propertyAddress?: NullableStringFieldUpdateOperationsInput | string | null
    targetPersona?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    metalFinish?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    linkedAnalysis?: AnalysisUpdateOneWithoutDesignProjectsNestedInput
    cartItems?: ShoppingCartItemUpdateManyWithoutProjectNestedInput
    finishSchedule?: FinishScheduleUpdateOneWithoutProjectNestedInput
  }

  export type DesignProjectUncheckedUpdateWithoutRoomsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    propertyAddress?: NullableStringFieldUpdateOperationsInput | string | null
    linkedAnalysisId?: NullableStringFieldUpdateOperationsInput | string | null
    targetPersona?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    metalFinish?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cartItems?: ShoppingCartItemUncheckedUpdateManyWithoutProjectNestedInput
    finishSchedule?: FinishScheduleUncheckedUpdateOneWithoutProjectNestedInput
  }

  export type RoomProductUpsertWithWhereUniqueWithoutRoomInput = {
    where: RoomProductWhereUniqueInput
    update: XOR<RoomProductUpdateWithoutRoomInput, RoomProductUncheckedUpdateWithoutRoomInput>
    create: XOR<RoomProductCreateWithoutRoomInput, RoomProductUncheckedCreateWithoutRoomInput>
  }

  export type RoomProductUpdateWithWhereUniqueWithoutRoomInput = {
    where: RoomProductWhereUniqueInput
    data: XOR<RoomProductUpdateWithoutRoomInput, RoomProductUncheckedUpdateWithoutRoomInput>
  }

  export type RoomProductUpdateManyWithWhereWithoutRoomInput = {
    where: RoomProductScalarWhereInput
    data: XOR<RoomProductUpdateManyMutationInput, RoomProductUncheckedUpdateManyWithoutRoomInput>
  }

  export type RoomProductScalarWhereInput = {
    AND?: RoomProductScalarWhereInput | RoomProductScalarWhereInput[]
    OR?: RoomProductScalarWhereInput[]
    NOT?: RoomProductScalarWhereInput | RoomProductScalarWhereInput[]
    id?: StringFilter<"RoomProduct"> | string
    roomId?: StringFilter<"RoomProduct"> | string
    name?: StringFilter<"RoomProduct"> | string
    category?: StringFilter<"RoomProduct"> | string
    description?: StringNullableFilter<"RoomProduct"> | string | null
    imageUrl?: StringNullableFilter<"RoomProduct"> | string | null
    price?: FloatFilter<"RoomProduct"> | number
    retailer?: StringFilter<"RoomProduct"> | string
    productUrl?: StringFilter<"RoomProduct"> | string
    sku?: StringNullableFilter<"RoomProduct"> | string | null
    aiConfidence?: FloatNullableFilter<"RoomProduct"> | number | null
    coordinates?: JsonNullableFilter<"RoomProduct">
    matchReason?: StringNullableFilter<"RoomProduct"> | string | null
    alternatives?: JsonNullableFilter<"RoomProduct">
    createdAt?: DateTimeFilter<"RoomProduct"> | Date | string
  }

  export type DesignRoomCreateWithoutProductsInput = {
    id?: string
    roomType: string
    name: string
    widthFt?: number | null
    lengthFt?: number | null
    heightFt?: number | null
    sqft?: number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: number | null
    styleNotes?: string | null
    generationStatus?: string
    generationError?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    project: DesignProjectCreateNestedOneWithoutRoomsInput
  }

  export type DesignRoomUncheckedCreateWithoutProductsInput = {
    id?: string
    projectId: string
    roomType: string
    name: string
    widthFt?: number | null
    lengthFt?: number | null
    heightFt?: number | null
    sqft?: number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: number | null
    styleNotes?: string | null
    generationStatus?: string
    generationError?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DesignRoomCreateOrConnectWithoutProductsInput = {
    where: DesignRoomWhereUniqueInput
    create: XOR<DesignRoomCreateWithoutProductsInput, DesignRoomUncheckedCreateWithoutProductsInput>
  }

  export type ShoppingCartItemCreateWithoutProductInput = {
    id?: string
    quantity?: number
    notes?: string | null
    createdAt?: Date | string
    project: DesignProjectCreateNestedOneWithoutCartItemsInput
  }

  export type ShoppingCartItemUncheckedCreateWithoutProductInput = {
    id?: string
    projectId: string
    quantity?: number
    notes?: string | null
    createdAt?: Date | string
  }

  export type ShoppingCartItemCreateOrConnectWithoutProductInput = {
    where: ShoppingCartItemWhereUniqueInput
    create: XOR<ShoppingCartItemCreateWithoutProductInput, ShoppingCartItemUncheckedCreateWithoutProductInput>
  }

  export type ShoppingCartItemCreateManyProductInputEnvelope = {
    data: ShoppingCartItemCreateManyProductInput | ShoppingCartItemCreateManyProductInput[]
    skipDuplicates?: boolean
  }

  export type DesignRoomUpsertWithoutProductsInput = {
    update: XOR<DesignRoomUpdateWithoutProductsInput, DesignRoomUncheckedUpdateWithoutProductsInput>
    create: XOR<DesignRoomCreateWithoutProductsInput, DesignRoomUncheckedCreateWithoutProductsInput>
    where?: DesignRoomWhereInput
  }

  export type DesignRoomUpdateToOneWithWhereWithoutProductsInput = {
    where?: DesignRoomWhereInput
    data: XOR<DesignRoomUpdateWithoutProductsInput, DesignRoomUncheckedUpdateWithoutProductsInput>
  }

  export type DesignRoomUpdateWithoutProductsInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    widthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    lengthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    heightFt?: NullableFloatFieldUpdateOperationsInput | number | null
    sqft?: NullableFloatFieldUpdateOperationsInput | number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: NullableIntFieldUpdateOperationsInput | number | null
    styleNotes?: NullableStringFieldUpdateOperationsInput | string | null
    generationStatus?: StringFieldUpdateOperationsInput | string
    generationError?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: DesignProjectUpdateOneRequiredWithoutRoomsNestedInput
  }

  export type DesignRoomUncheckedUpdateWithoutProductsInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    roomType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    widthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    lengthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    heightFt?: NullableFloatFieldUpdateOperationsInput | number | null
    sqft?: NullableFloatFieldUpdateOperationsInput | number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: NullableIntFieldUpdateOperationsInput | number | null
    styleNotes?: NullableStringFieldUpdateOperationsInput | string | null
    generationStatus?: StringFieldUpdateOperationsInput | string
    generationError?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShoppingCartItemUpsertWithWhereUniqueWithoutProductInput = {
    where: ShoppingCartItemWhereUniqueInput
    update: XOR<ShoppingCartItemUpdateWithoutProductInput, ShoppingCartItemUncheckedUpdateWithoutProductInput>
    create: XOR<ShoppingCartItemCreateWithoutProductInput, ShoppingCartItemUncheckedCreateWithoutProductInput>
  }

  export type ShoppingCartItemUpdateWithWhereUniqueWithoutProductInput = {
    where: ShoppingCartItemWhereUniqueInput
    data: XOR<ShoppingCartItemUpdateWithoutProductInput, ShoppingCartItemUncheckedUpdateWithoutProductInput>
  }

  export type ShoppingCartItemUpdateManyWithWhereWithoutProductInput = {
    where: ShoppingCartItemScalarWhereInput
    data: XOR<ShoppingCartItemUpdateManyMutationInput, ShoppingCartItemUncheckedUpdateManyWithoutProductInput>
  }

  export type DesignProjectCreateWithoutCartItemsInput = {
    id?: string
    userId?: string | null
    name: string
    propertyAddress?: string | null
    targetPersona: string
    budget: string
    metalFinish?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    linkedAnalysis?: AnalysisCreateNestedOneWithoutDesignProjectsInput
    rooms?: DesignRoomCreateNestedManyWithoutProjectInput
    finishSchedule?: FinishScheduleCreateNestedOneWithoutProjectInput
  }

  export type DesignProjectUncheckedCreateWithoutCartItemsInput = {
    id?: string
    userId?: string | null
    name: string
    propertyAddress?: string | null
    linkedAnalysisId?: string | null
    targetPersona: string
    budget: string
    metalFinish?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    rooms?: DesignRoomUncheckedCreateNestedManyWithoutProjectInput
    finishSchedule?: FinishScheduleUncheckedCreateNestedOneWithoutProjectInput
  }

  export type DesignProjectCreateOrConnectWithoutCartItemsInput = {
    where: DesignProjectWhereUniqueInput
    create: XOR<DesignProjectCreateWithoutCartItemsInput, DesignProjectUncheckedCreateWithoutCartItemsInput>
  }

  export type RoomProductCreateWithoutCartItemsInput = {
    id?: string
    name: string
    category: string
    description?: string | null
    imageUrl?: string | null
    price: number
    retailer: string
    productUrl: string
    sku?: string | null
    aiConfidence?: number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    room: DesignRoomCreateNestedOneWithoutProductsInput
  }

  export type RoomProductUncheckedCreateWithoutCartItemsInput = {
    id?: string
    roomId: string
    name: string
    category: string
    description?: string | null
    imageUrl?: string | null
    price: number
    retailer: string
    productUrl: string
    sku?: string | null
    aiConfidence?: number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type RoomProductCreateOrConnectWithoutCartItemsInput = {
    where: RoomProductWhereUniqueInput
    create: XOR<RoomProductCreateWithoutCartItemsInput, RoomProductUncheckedCreateWithoutCartItemsInput>
  }

  export type DesignProjectUpsertWithoutCartItemsInput = {
    update: XOR<DesignProjectUpdateWithoutCartItemsInput, DesignProjectUncheckedUpdateWithoutCartItemsInput>
    create: XOR<DesignProjectCreateWithoutCartItemsInput, DesignProjectUncheckedCreateWithoutCartItemsInput>
    where?: DesignProjectWhereInput
  }

  export type DesignProjectUpdateToOneWithWhereWithoutCartItemsInput = {
    where?: DesignProjectWhereInput
    data: XOR<DesignProjectUpdateWithoutCartItemsInput, DesignProjectUncheckedUpdateWithoutCartItemsInput>
  }

  export type DesignProjectUpdateWithoutCartItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    propertyAddress?: NullableStringFieldUpdateOperationsInput | string | null
    targetPersona?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    metalFinish?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    linkedAnalysis?: AnalysisUpdateOneWithoutDesignProjectsNestedInput
    rooms?: DesignRoomUpdateManyWithoutProjectNestedInput
    finishSchedule?: FinishScheduleUpdateOneWithoutProjectNestedInput
  }

  export type DesignProjectUncheckedUpdateWithoutCartItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    propertyAddress?: NullableStringFieldUpdateOperationsInput | string | null
    linkedAnalysisId?: NullableStringFieldUpdateOperationsInput | string | null
    targetPersona?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    metalFinish?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rooms?: DesignRoomUncheckedUpdateManyWithoutProjectNestedInput
    finishSchedule?: FinishScheduleUncheckedUpdateOneWithoutProjectNestedInput
  }

  export type RoomProductUpsertWithoutCartItemsInput = {
    update: XOR<RoomProductUpdateWithoutCartItemsInput, RoomProductUncheckedUpdateWithoutCartItemsInput>
    create: XOR<RoomProductCreateWithoutCartItemsInput, RoomProductUncheckedCreateWithoutCartItemsInput>
    where?: RoomProductWhereInput
  }

  export type RoomProductUpdateToOneWithWhereWithoutCartItemsInput = {
    where?: RoomProductWhereInput
    data: XOR<RoomProductUpdateWithoutCartItemsInput, RoomProductUncheckedUpdateWithoutCartItemsInput>
  }

  export type RoomProductUpdateWithoutCartItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    retailer?: StringFieldUpdateOperationsInput | string
    productUrl?: StringFieldUpdateOperationsInput | string
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    aiConfidence?: NullableFloatFieldUpdateOperationsInput | number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: NullableStringFieldUpdateOperationsInput | string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    room?: DesignRoomUpdateOneRequiredWithoutProductsNestedInput
  }

  export type RoomProductUncheckedUpdateWithoutCartItemsInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    retailer?: StringFieldUpdateOperationsInput | string
    productUrl?: StringFieldUpdateOperationsInput | string
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    aiConfidence?: NullableFloatFieldUpdateOperationsInput | number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: NullableStringFieldUpdateOperationsInput | string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DesignProjectCreateWithoutFinishScheduleInput = {
    id?: string
    userId?: string | null
    name: string
    propertyAddress?: string | null
    targetPersona: string
    budget: string
    metalFinish?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    linkedAnalysis?: AnalysisCreateNestedOneWithoutDesignProjectsInput
    rooms?: DesignRoomCreateNestedManyWithoutProjectInput
    cartItems?: ShoppingCartItemCreateNestedManyWithoutProjectInput
  }

  export type DesignProjectUncheckedCreateWithoutFinishScheduleInput = {
    id?: string
    userId?: string | null
    name: string
    propertyAddress?: string | null
    linkedAnalysisId?: string | null
    targetPersona: string
    budget: string
    metalFinish?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
    rooms?: DesignRoomUncheckedCreateNestedManyWithoutProjectInput
    cartItems?: ShoppingCartItemUncheckedCreateNestedManyWithoutProjectInput
  }

  export type DesignProjectCreateOrConnectWithoutFinishScheduleInput = {
    where: DesignProjectWhereUniqueInput
    create: XOR<DesignProjectCreateWithoutFinishScheduleInput, DesignProjectUncheckedCreateWithoutFinishScheduleInput>
  }

  export type DesignProjectUpsertWithoutFinishScheduleInput = {
    update: XOR<DesignProjectUpdateWithoutFinishScheduleInput, DesignProjectUncheckedUpdateWithoutFinishScheduleInput>
    create: XOR<DesignProjectCreateWithoutFinishScheduleInput, DesignProjectUncheckedCreateWithoutFinishScheduleInput>
    where?: DesignProjectWhereInput
  }

  export type DesignProjectUpdateToOneWithWhereWithoutFinishScheduleInput = {
    where?: DesignProjectWhereInput
    data: XOR<DesignProjectUpdateWithoutFinishScheduleInput, DesignProjectUncheckedUpdateWithoutFinishScheduleInput>
  }

  export type DesignProjectUpdateWithoutFinishScheduleInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    propertyAddress?: NullableStringFieldUpdateOperationsInput | string | null
    targetPersona?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    metalFinish?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    linkedAnalysis?: AnalysisUpdateOneWithoutDesignProjectsNestedInput
    rooms?: DesignRoomUpdateManyWithoutProjectNestedInput
    cartItems?: ShoppingCartItemUpdateManyWithoutProjectNestedInput
  }

  export type DesignProjectUncheckedUpdateWithoutFinishScheduleInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    propertyAddress?: NullableStringFieldUpdateOperationsInput | string | null
    linkedAnalysisId?: NullableStringFieldUpdateOperationsInput | string | null
    targetPersona?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    metalFinish?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rooms?: DesignRoomUncheckedUpdateManyWithoutProjectNestedInput
    cartItems?: ShoppingCartItemUncheckedUpdateManyWithoutProjectNestedInput
  }

  export type DesignProjectCreateManyLinkedAnalysisInput = {
    id?: string
    userId?: string | null
    name: string
    propertyAddress?: string | null
    targetPersona: string
    budget: string
    metalFinish?: string
    status?: string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DesignProjectUpdateWithoutLinkedAnalysisInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    propertyAddress?: NullableStringFieldUpdateOperationsInput | string | null
    targetPersona?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    metalFinish?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rooms?: DesignRoomUpdateManyWithoutProjectNestedInput
    cartItems?: ShoppingCartItemUpdateManyWithoutProjectNestedInput
    finishSchedule?: FinishScheduleUpdateOneWithoutProjectNestedInput
  }

  export type DesignProjectUncheckedUpdateWithoutLinkedAnalysisInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    propertyAddress?: NullableStringFieldUpdateOperationsInput | string | null
    targetPersona?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    metalFinish?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rooms?: DesignRoomUncheckedUpdateManyWithoutProjectNestedInput
    cartItems?: ShoppingCartItemUncheckedUpdateManyWithoutProjectNestedInput
    finishSchedule?: FinishScheduleUncheckedUpdateOneWithoutProjectNestedInput
  }

  export type DesignProjectUncheckedUpdateManyWithoutLinkedAnalysisInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    propertyAddress?: NullableStringFieldUpdateOperationsInput | string | null
    targetPersona?: StringFieldUpdateOperationsInput | string
    budget?: StringFieldUpdateOperationsInput | string
    metalFinish?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DesignRoomCreateManyProjectInput = {
    id?: string
    roomType: string
    name: string
    widthFt?: number | null
    lengthFt?: number | null
    heightFt?: number | null
    sqft?: number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: number | null
    styleNotes?: string | null
    generationStatus?: string
    generationError?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ShoppingCartItemCreateManyProjectInput = {
    id?: string
    productId: string
    quantity?: number
    notes?: string | null
    createdAt?: Date | string
  }

  export type DesignRoomUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    widthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    lengthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    heightFt?: NullableFloatFieldUpdateOperationsInput | number | null
    sqft?: NullableFloatFieldUpdateOperationsInput | number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: NullableIntFieldUpdateOperationsInput | number | null
    styleNotes?: NullableStringFieldUpdateOperationsInput | string | null
    generationStatus?: StringFieldUpdateOperationsInput | string
    generationError?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: RoomProductUpdateManyWithoutRoomNestedInput
  }

  export type DesignRoomUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    widthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    lengthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    heightFt?: NullableFloatFieldUpdateOperationsInput | number | null
    sqft?: NullableFloatFieldUpdateOperationsInput | number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: NullableIntFieldUpdateOperationsInput | number | null
    styleNotes?: NullableStringFieldUpdateOperationsInput | string | null
    generationStatus?: StringFieldUpdateOperationsInput | string
    generationError?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    products?: RoomProductUncheckedUpdateManyWithoutRoomNestedInput
  }

  export type DesignRoomUncheckedUpdateManyWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    roomType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    widthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    lengthFt?: NullableFloatFieldUpdateOperationsInput | number | null
    heightFt?: NullableFloatFieldUpdateOperationsInput | number | null
    sqft?: NullableFloatFieldUpdateOperationsInput | number | null
    originalPhotos?: JsonNullValueInput | InputJsonValue
    photoAnalysis?: NullableJsonNullValueInput | InputJsonValue
    renderedImages?: NullableJsonNullValueInput | InputJsonValue
    selectedRender?: NullableIntFieldUpdateOperationsInput | number | null
    styleNotes?: NullableStringFieldUpdateOperationsInput | string | null
    generationStatus?: StringFieldUpdateOperationsInput | string
    generationError?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShoppingCartItemUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    product?: RoomProductUpdateOneRequiredWithoutCartItemsNestedInput
  }

  export type ShoppingCartItemUncheckedUpdateWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShoppingCartItemUncheckedUpdateManyWithoutProjectInput = {
    id?: StringFieldUpdateOperationsInput | string
    productId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoomProductCreateManyRoomInput = {
    id?: string
    name: string
    category: string
    description?: string | null
    imageUrl?: string | null
    price: number
    retailer: string
    productUrl: string
    sku?: string | null
    aiConfidence?: number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type RoomProductUpdateWithoutRoomInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    retailer?: StringFieldUpdateOperationsInput | string
    productUrl?: StringFieldUpdateOperationsInput | string
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    aiConfidence?: NullableFloatFieldUpdateOperationsInput | number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: NullableStringFieldUpdateOperationsInput | string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cartItems?: ShoppingCartItemUpdateManyWithoutProductNestedInput
  }

  export type RoomProductUncheckedUpdateWithoutRoomInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    retailer?: StringFieldUpdateOperationsInput | string
    productUrl?: StringFieldUpdateOperationsInput | string
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    aiConfidence?: NullableFloatFieldUpdateOperationsInput | number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: NullableStringFieldUpdateOperationsInput | string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    cartItems?: ShoppingCartItemUncheckedUpdateManyWithoutProductNestedInput
  }

  export type RoomProductUncheckedUpdateManyWithoutRoomInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    price?: FloatFieldUpdateOperationsInput | number
    retailer?: StringFieldUpdateOperationsInput | string
    productUrl?: StringFieldUpdateOperationsInput | string
    sku?: NullableStringFieldUpdateOperationsInput | string | null
    aiConfidence?: NullableFloatFieldUpdateOperationsInput | number | null
    coordinates?: NullableJsonNullValueInput | InputJsonValue
    matchReason?: NullableStringFieldUpdateOperationsInput | string | null
    alternatives?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShoppingCartItemCreateManyProductInput = {
    id?: string
    projectId: string
    quantity?: number
    notes?: string | null
    createdAt?: Date | string
  }

  export type ShoppingCartItemUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    project?: DesignProjectUpdateOneRequiredWithoutCartItemsNestedInput
  }

  export type ShoppingCartItemUncheckedUpdateWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ShoppingCartItemUncheckedUpdateManyWithoutProductInput = {
    id?: StringFieldUpdateOperationsInput | string
    projectId?: StringFieldUpdateOperationsInput | string
    quantity?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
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