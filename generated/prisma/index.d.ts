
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
 * Model Hospital
 * 
 */
export type Hospital = $Result.DefaultSelection<Prisma.$HospitalPayload>
/**
 * Model Department
 * 
 */
export type Department = $Result.DefaultSelection<Prisma.$DepartmentPayload>
/**
 * Model KpiCategory
 * 
 */
export type KpiCategory = $Result.DefaultSelection<Prisma.$KpiCategoryPayload>
/**
 * Model Kpi
 * 
 */
export type Kpi = $Result.DefaultSelection<Prisma.$KpiPayload>
/**
 * Model KpiTarget
 * 
 */
export type KpiTarget = $Result.DefaultSelection<Prisma.$KpiTargetPayload>
/**
 * Model KpiResult
 * 
 */
export type KpiResult = $Result.DefaultSelection<Prisma.$KpiResultPayload>
/**
 * Model Role
 * 
 */
export type Role = $Result.DefaultSelection<Prisma.$RolePayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model AuditLog
 * 
 */
export type AuditLog = $Result.DefaultSelection<Prisma.$AuditLogPayload>
/**
 * Model KpiDashboard
 * 
 */
export type KpiDashboard = $Result.DefaultSelection<Prisma.$KpiDashboardPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Hospitals
 * const hospitals = await prisma.hospital.findMany()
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
   * // Fetch zero or more Hospitals
   * const hospitals = await prisma.hospital.findMany()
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
   * `prisma.hospital`: Exposes CRUD operations for the **Hospital** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Hospitals
    * const hospitals = await prisma.hospital.findMany()
    * ```
    */
  get hospital(): Prisma.HospitalDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.department`: Exposes CRUD operations for the **Department** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Departments
    * const departments = await prisma.department.findMany()
    * ```
    */
  get department(): Prisma.DepartmentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.kpiCategory`: Exposes CRUD operations for the **KpiCategory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more KpiCategories
    * const kpiCategories = await prisma.kpiCategory.findMany()
    * ```
    */
  get kpiCategory(): Prisma.KpiCategoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.kpi`: Exposes CRUD operations for the **Kpi** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Kpis
    * const kpis = await prisma.kpi.findMany()
    * ```
    */
  get kpi(): Prisma.KpiDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.kpiTarget`: Exposes CRUD operations for the **KpiTarget** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more KpiTargets
    * const kpiTargets = await prisma.kpiTarget.findMany()
    * ```
    */
  get kpiTarget(): Prisma.KpiTargetDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.kpiResult`: Exposes CRUD operations for the **KpiResult** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more KpiResults
    * const kpiResults = await prisma.kpiResult.findMany()
    * ```
    */
  get kpiResult(): Prisma.KpiResultDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.role`: Exposes CRUD operations for the **Role** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Roles
    * const roles = await prisma.role.findMany()
    * ```
    */
  get role(): Prisma.RoleDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.auditLog`: Exposes CRUD operations for the **AuditLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AuditLogs
    * const auditLogs = await prisma.auditLog.findMany()
    * ```
    */
  get auditLog(): Prisma.AuditLogDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.kpiDashboard`: Exposes CRUD operations for the **KpiDashboard** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more KpiDashboards
    * const kpiDashboards = await prisma.kpiDashboard.findMany()
    * ```
    */
  get kpiDashboard(): Prisma.KpiDashboardDelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 7.1.0
   * Query Engine version: ab635e6b9d606fa5c8fb8b1a7f909c3c3c1c98ba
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
    Hospital: 'Hospital',
    Department: 'Department',
    KpiCategory: 'KpiCategory',
    Kpi: 'Kpi',
    KpiTarget: 'KpiTarget',
    KpiResult: 'KpiResult',
    Role: 'Role',
    User: 'User',
    AuditLog: 'AuditLog',
    KpiDashboard: 'KpiDashboard'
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
      modelProps: "hospital" | "department" | "kpiCategory" | "kpi" | "kpiTarget" | "kpiResult" | "role" | "user" | "auditLog" | "kpiDashboard"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Hospital: {
        payload: Prisma.$HospitalPayload<ExtArgs>
        fields: Prisma.HospitalFieldRefs
        operations: {
          findUnique: {
            args: Prisma.HospitalFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HospitalPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.HospitalFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HospitalPayload>
          }
          findFirst: {
            args: Prisma.HospitalFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HospitalPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.HospitalFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HospitalPayload>
          }
          findMany: {
            args: Prisma.HospitalFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HospitalPayload>[]
          }
          create: {
            args: Prisma.HospitalCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HospitalPayload>
          }
          createMany: {
            args: Prisma.HospitalCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.HospitalCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HospitalPayload>[]
          }
          delete: {
            args: Prisma.HospitalDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HospitalPayload>
          }
          update: {
            args: Prisma.HospitalUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HospitalPayload>
          }
          deleteMany: {
            args: Prisma.HospitalDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.HospitalUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.HospitalUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HospitalPayload>[]
          }
          upsert: {
            args: Prisma.HospitalUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HospitalPayload>
          }
          aggregate: {
            args: Prisma.HospitalAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHospital>
          }
          groupBy: {
            args: Prisma.HospitalGroupByArgs<ExtArgs>
            result: $Utils.Optional<HospitalGroupByOutputType>[]
          }
          count: {
            args: Prisma.HospitalCountArgs<ExtArgs>
            result: $Utils.Optional<HospitalCountAggregateOutputType> | number
          }
        }
      }
      Department: {
        payload: Prisma.$DepartmentPayload<ExtArgs>
        fields: Prisma.DepartmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DepartmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DepartmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPayload>
          }
          findFirst: {
            args: Prisma.DepartmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DepartmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPayload>
          }
          findMany: {
            args: Prisma.DepartmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPayload>[]
          }
          create: {
            args: Prisma.DepartmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPayload>
          }
          createMany: {
            args: Prisma.DepartmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DepartmentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPayload>[]
          }
          delete: {
            args: Prisma.DepartmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPayload>
          }
          update: {
            args: Prisma.DepartmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPayload>
          }
          deleteMany: {
            args: Prisma.DepartmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DepartmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DepartmentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPayload>[]
          }
          upsert: {
            args: Prisma.DepartmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DepartmentPayload>
          }
          aggregate: {
            args: Prisma.DepartmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDepartment>
          }
          groupBy: {
            args: Prisma.DepartmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<DepartmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.DepartmentCountArgs<ExtArgs>
            result: $Utils.Optional<DepartmentCountAggregateOutputType> | number
          }
        }
      }
      KpiCategory: {
        payload: Prisma.$KpiCategoryPayload<ExtArgs>
        fields: Prisma.KpiCategoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.KpiCategoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiCategoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.KpiCategoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiCategoryPayload>
          }
          findFirst: {
            args: Prisma.KpiCategoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiCategoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.KpiCategoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiCategoryPayload>
          }
          findMany: {
            args: Prisma.KpiCategoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiCategoryPayload>[]
          }
          create: {
            args: Prisma.KpiCategoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiCategoryPayload>
          }
          createMany: {
            args: Prisma.KpiCategoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.KpiCategoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiCategoryPayload>[]
          }
          delete: {
            args: Prisma.KpiCategoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiCategoryPayload>
          }
          update: {
            args: Prisma.KpiCategoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiCategoryPayload>
          }
          deleteMany: {
            args: Prisma.KpiCategoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.KpiCategoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.KpiCategoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiCategoryPayload>[]
          }
          upsert: {
            args: Prisma.KpiCategoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiCategoryPayload>
          }
          aggregate: {
            args: Prisma.KpiCategoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateKpiCategory>
          }
          groupBy: {
            args: Prisma.KpiCategoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<KpiCategoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.KpiCategoryCountArgs<ExtArgs>
            result: $Utils.Optional<KpiCategoryCountAggregateOutputType> | number
          }
        }
      }
      Kpi: {
        payload: Prisma.$KpiPayload<ExtArgs>
        fields: Prisma.KpiFieldRefs
        operations: {
          findUnique: {
            args: Prisma.KpiFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.KpiFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiPayload>
          }
          findFirst: {
            args: Prisma.KpiFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.KpiFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiPayload>
          }
          findMany: {
            args: Prisma.KpiFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiPayload>[]
          }
          create: {
            args: Prisma.KpiCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiPayload>
          }
          createMany: {
            args: Prisma.KpiCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.KpiCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiPayload>[]
          }
          delete: {
            args: Prisma.KpiDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiPayload>
          }
          update: {
            args: Prisma.KpiUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiPayload>
          }
          deleteMany: {
            args: Prisma.KpiDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.KpiUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.KpiUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiPayload>[]
          }
          upsert: {
            args: Prisma.KpiUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiPayload>
          }
          aggregate: {
            args: Prisma.KpiAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateKpi>
          }
          groupBy: {
            args: Prisma.KpiGroupByArgs<ExtArgs>
            result: $Utils.Optional<KpiGroupByOutputType>[]
          }
          count: {
            args: Prisma.KpiCountArgs<ExtArgs>
            result: $Utils.Optional<KpiCountAggregateOutputType> | number
          }
        }
      }
      KpiTarget: {
        payload: Prisma.$KpiTargetPayload<ExtArgs>
        fields: Prisma.KpiTargetFieldRefs
        operations: {
          findUnique: {
            args: Prisma.KpiTargetFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiTargetPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.KpiTargetFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiTargetPayload>
          }
          findFirst: {
            args: Prisma.KpiTargetFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiTargetPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.KpiTargetFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiTargetPayload>
          }
          findMany: {
            args: Prisma.KpiTargetFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiTargetPayload>[]
          }
          create: {
            args: Prisma.KpiTargetCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiTargetPayload>
          }
          createMany: {
            args: Prisma.KpiTargetCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.KpiTargetCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiTargetPayload>[]
          }
          delete: {
            args: Prisma.KpiTargetDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiTargetPayload>
          }
          update: {
            args: Prisma.KpiTargetUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiTargetPayload>
          }
          deleteMany: {
            args: Prisma.KpiTargetDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.KpiTargetUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.KpiTargetUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiTargetPayload>[]
          }
          upsert: {
            args: Prisma.KpiTargetUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiTargetPayload>
          }
          aggregate: {
            args: Prisma.KpiTargetAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateKpiTarget>
          }
          groupBy: {
            args: Prisma.KpiTargetGroupByArgs<ExtArgs>
            result: $Utils.Optional<KpiTargetGroupByOutputType>[]
          }
          count: {
            args: Prisma.KpiTargetCountArgs<ExtArgs>
            result: $Utils.Optional<KpiTargetCountAggregateOutputType> | number
          }
        }
      }
      KpiResult: {
        payload: Prisma.$KpiResultPayload<ExtArgs>
        fields: Prisma.KpiResultFieldRefs
        operations: {
          findUnique: {
            args: Prisma.KpiResultFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiResultPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.KpiResultFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiResultPayload>
          }
          findFirst: {
            args: Prisma.KpiResultFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiResultPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.KpiResultFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiResultPayload>
          }
          findMany: {
            args: Prisma.KpiResultFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiResultPayload>[]
          }
          create: {
            args: Prisma.KpiResultCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiResultPayload>
          }
          createMany: {
            args: Prisma.KpiResultCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.KpiResultCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiResultPayload>[]
          }
          delete: {
            args: Prisma.KpiResultDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiResultPayload>
          }
          update: {
            args: Prisma.KpiResultUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiResultPayload>
          }
          deleteMany: {
            args: Prisma.KpiResultDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.KpiResultUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.KpiResultUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiResultPayload>[]
          }
          upsert: {
            args: Prisma.KpiResultUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiResultPayload>
          }
          aggregate: {
            args: Prisma.KpiResultAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateKpiResult>
          }
          groupBy: {
            args: Prisma.KpiResultGroupByArgs<ExtArgs>
            result: $Utils.Optional<KpiResultGroupByOutputType>[]
          }
          count: {
            args: Prisma.KpiResultCountArgs<ExtArgs>
            result: $Utils.Optional<KpiResultCountAggregateOutputType> | number
          }
        }
      }
      Role: {
        payload: Prisma.$RolePayload<ExtArgs>
        fields: Prisma.RoleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RoleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RoleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          findFirst: {
            args: Prisma.RoleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RoleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          findMany: {
            args: Prisma.RoleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>[]
          }
          create: {
            args: Prisma.RoleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          createMany: {
            args: Prisma.RoleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RoleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>[]
          }
          delete: {
            args: Prisma.RoleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          update: {
            args: Prisma.RoleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          deleteMany: {
            args: Prisma.RoleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RoleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RoleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>[]
          }
          upsert: {
            args: Prisma.RoleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          aggregate: {
            args: Prisma.RoleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRole>
          }
          groupBy: {
            args: Prisma.RoleGroupByArgs<ExtArgs>
            result: $Utils.Optional<RoleGroupByOutputType>[]
          }
          count: {
            args: Prisma.RoleCountArgs<ExtArgs>
            result: $Utils.Optional<RoleCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      AuditLog: {
        payload: Prisma.$AuditLogPayload<ExtArgs>
        fields: Prisma.AuditLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AuditLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AuditLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findFirst: {
            args: Prisma.AuditLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AuditLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findMany: {
            args: Prisma.AuditLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          create: {
            args: Prisma.AuditLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          createMany: {
            args: Prisma.AuditLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AuditLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          delete: {
            args: Prisma.AuditLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          update: {
            args: Prisma.AuditLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          deleteMany: {
            args: Prisma.AuditLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AuditLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AuditLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          upsert: {
            args: Prisma.AuditLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          aggregate: {
            args: Prisma.AuditLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAuditLog>
          }
          groupBy: {
            args: Prisma.AuditLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<AuditLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.AuditLogCountArgs<ExtArgs>
            result: $Utils.Optional<AuditLogCountAggregateOutputType> | number
          }
        }
      }
      KpiDashboard: {
        payload: Prisma.$KpiDashboardPayload<ExtArgs>
        fields: Prisma.KpiDashboardFieldRefs
        operations: {
          findUnique: {
            args: Prisma.KpiDashboardFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiDashboardPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.KpiDashboardFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiDashboardPayload>
          }
          findFirst: {
            args: Prisma.KpiDashboardFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiDashboardPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.KpiDashboardFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiDashboardPayload>
          }
          findMany: {
            args: Prisma.KpiDashboardFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiDashboardPayload>[]
          }
          create: {
            args: Prisma.KpiDashboardCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiDashboardPayload>
          }
          createMany: {
            args: Prisma.KpiDashboardCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.KpiDashboardCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiDashboardPayload>[]
          }
          delete: {
            args: Prisma.KpiDashboardDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiDashboardPayload>
          }
          update: {
            args: Prisma.KpiDashboardUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiDashboardPayload>
          }
          deleteMany: {
            args: Prisma.KpiDashboardDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.KpiDashboardUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.KpiDashboardUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiDashboardPayload>[]
          }
          upsert: {
            args: Prisma.KpiDashboardUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$KpiDashboardPayload>
          }
          aggregate: {
            args: Prisma.KpiDashboardAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateKpiDashboard>
          }
          groupBy: {
            args: Prisma.KpiDashboardGroupByArgs<ExtArgs>
            result: $Utils.Optional<KpiDashboardGroupByOutputType>[]
          }
          count: {
            args: Prisma.KpiDashboardCountArgs<ExtArgs>
            result: $Utils.Optional<KpiDashboardCountAggregateOutputType> | number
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
    hospital?: HospitalOmit
    department?: DepartmentOmit
    kpiCategory?: KpiCategoryOmit
    kpi?: KpiOmit
    kpiTarget?: KpiTargetOmit
    kpiResult?: KpiResultOmit
    role?: RoleOmit
    user?: UserOmit
    auditLog?: AuditLogOmit
    kpiDashboard?: KpiDashboardOmit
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
   * Count Type HospitalCountOutputType
   */

  export type HospitalCountOutputType = {
    departments: number
    users: number
  }

  export type HospitalCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    departments?: boolean | HospitalCountOutputTypeCountDepartmentsArgs
    users?: boolean | HospitalCountOutputTypeCountUsersArgs
  }

  // Custom InputTypes
  /**
   * HospitalCountOutputType without action
   */
  export type HospitalCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HospitalCountOutputType
     */
    select?: HospitalCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * HospitalCountOutputType without action
   */
  export type HospitalCountOutputTypeCountDepartmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DepartmentWhereInput
  }

  /**
   * HospitalCountOutputType without action
   */
  export type HospitalCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }


  /**
   * Count Type DepartmentCountOutputType
   */

  export type DepartmentCountOutputType = {
    children: number
    kpis: number
    users: number
    kpiResults: number
  }

  export type DepartmentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    children?: boolean | DepartmentCountOutputTypeCountChildrenArgs
    kpis?: boolean | DepartmentCountOutputTypeCountKpisArgs
    users?: boolean | DepartmentCountOutputTypeCountUsersArgs
    kpiResults?: boolean | DepartmentCountOutputTypeCountKpiResultsArgs
  }

  // Custom InputTypes
  /**
   * DepartmentCountOutputType without action
   */
  export type DepartmentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DepartmentCountOutputType
     */
    select?: DepartmentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DepartmentCountOutputType without action
   */
  export type DepartmentCountOutputTypeCountChildrenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DepartmentWhereInput
  }

  /**
   * DepartmentCountOutputType without action
   */
  export type DepartmentCountOutputTypeCountKpisArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KpiWhereInput
  }

  /**
   * DepartmentCountOutputType without action
   */
  export type DepartmentCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }

  /**
   * DepartmentCountOutputType without action
   */
  export type DepartmentCountOutputTypeCountKpiResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KpiResultWhereInput
  }


  /**
   * Count Type KpiCategoryCountOutputType
   */

  export type KpiCategoryCountOutputType = {
    kpis: number
  }

  export type KpiCategoryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    kpis?: boolean | KpiCategoryCountOutputTypeCountKpisArgs
  }

  // Custom InputTypes
  /**
   * KpiCategoryCountOutputType without action
   */
  export type KpiCategoryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiCategoryCountOutputType
     */
    select?: KpiCategoryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * KpiCategoryCountOutputType without action
   */
  export type KpiCategoryCountOutputTypeCountKpisArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KpiWhereInput
  }


  /**
   * Count Type KpiCountOutputType
   */

  export type KpiCountOutputType = {
    targets: number
    results: number
  }

  export type KpiCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    targets?: boolean | KpiCountOutputTypeCountTargetsArgs
    results?: boolean | KpiCountOutputTypeCountResultsArgs
  }

  // Custom InputTypes
  /**
   * KpiCountOutputType without action
   */
  export type KpiCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiCountOutputType
     */
    select?: KpiCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * KpiCountOutputType without action
   */
  export type KpiCountOutputTypeCountTargetsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KpiTargetWhereInput
  }

  /**
   * KpiCountOutputType without action
   */
  export type KpiCountOutputTypeCountResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KpiResultWhereInput
  }


  /**
   * Count Type RoleCountOutputType
   */

  export type RoleCountOutputType = {
    users: number
  }

  export type RoleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | RoleCountOutputTypeCountUsersArgs
  }

  // Custom InputTypes
  /**
   * RoleCountOutputType without action
   */
  export type RoleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoleCountOutputType
     */
    select?: RoleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RoleCountOutputType without action
   */
  export type RoleCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    submittedResults: number
    approvedResults: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    submittedResults?: boolean | UserCountOutputTypeCountSubmittedResultsArgs
    approvedResults?: boolean | UserCountOutputTypeCountApprovedResultsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSubmittedResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KpiResultWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountApprovedResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KpiResultWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Hospital
   */

  export type AggregateHospital = {
    _count: HospitalCountAggregateOutputType | null
    _avg: HospitalAvgAggregateOutputType | null
    _sum: HospitalSumAggregateOutputType | null
    _min: HospitalMinAggregateOutputType | null
    _max: HospitalMaxAggregateOutputType | null
  }

  export type HospitalAvgAggregateOutputType = {
    id: number | null
  }

  export type HospitalSumAggregateOutputType = {
    id: number | null
  }

  export type HospitalMinAggregateOutputType = {
    id: number | null
    code: string | null
    name: string | null
    nameEn: string | null
    address: string | null
    phone: string | null
    email: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type HospitalMaxAggregateOutputType = {
    id: number | null
    code: string | null
    name: string | null
    nameEn: string | null
    address: string | null
    phone: string | null
    email: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type HospitalCountAggregateOutputType = {
    id: number
    code: number
    name: number
    nameEn: number
    address: number
    phone: number
    email: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type HospitalAvgAggregateInputType = {
    id?: true
  }

  export type HospitalSumAggregateInputType = {
    id?: true
  }

  export type HospitalMinAggregateInputType = {
    id?: true
    code?: true
    name?: true
    nameEn?: true
    address?: true
    phone?: true
    email?: true
    createdAt?: true
    updatedAt?: true
  }

  export type HospitalMaxAggregateInputType = {
    id?: true
    code?: true
    name?: true
    nameEn?: true
    address?: true
    phone?: true
    email?: true
    createdAt?: true
    updatedAt?: true
  }

  export type HospitalCountAggregateInputType = {
    id?: true
    code?: true
    name?: true
    nameEn?: true
    address?: true
    phone?: true
    email?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type HospitalAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Hospital to aggregate.
     */
    where?: HospitalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Hospitals to fetch.
     */
    orderBy?: HospitalOrderByWithRelationInput | HospitalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: HospitalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Hospitals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Hospitals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Hospitals
    **/
    _count?: true | HospitalCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: HospitalAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: HospitalSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: HospitalMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: HospitalMaxAggregateInputType
  }

  export type GetHospitalAggregateType<T extends HospitalAggregateArgs> = {
        [P in keyof T & keyof AggregateHospital]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHospital[P]>
      : GetScalarType<T[P], AggregateHospital[P]>
  }




  export type HospitalGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HospitalWhereInput
    orderBy?: HospitalOrderByWithAggregationInput | HospitalOrderByWithAggregationInput[]
    by: HospitalScalarFieldEnum[] | HospitalScalarFieldEnum
    having?: HospitalScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: HospitalCountAggregateInputType | true
    _avg?: HospitalAvgAggregateInputType
    _sum?: HospitalSumAggregateInputType
    _min?: HospitalMinAggregateInputType
    _max?: HospitalMaxAggregateInputType
  }

  export type HospitalGroupByOutputType = {
    id: number
    code: string
    name: string
    nameEn: string | null
    address: string | null
    phone: string | null
    email: string | null
    createdAt: Date
    updatedAt: Date
    _count: HospitalCountAggregateOutputType | null
    _avg: HospitalAvgAggregateOutputType | null
    _sum: HospitalSumAggregateOutputType | null
    _min: HospitalMinAggregateOutputType | null
    _max: HospitalMaxAggregateOutputType | null
  }

  type GetHospitalGroupByPayload<T extends HospitalGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<HospitalGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof HospitalGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], HospitalGroupByOutputType[P]>
            : GetScalarType<T[P], HospitalGroupByOutputType[P]>
        }
      >
    >


  export type HospitalSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    nameEn?: boolean
    address?: boolean
    phone?: boolean
    email?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    departments?: boolean | Hospital$departmentsArgs<ExtArgs>
    users?: boolean | Hospital$usersArgs<ExtArgs>
    _count?: boolean | HospitalCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["hospital"]>

  export type HospitalSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    nameEn?: boolean
    address?: boolean
    phone?: boolean
    email?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["hospital"]>

  export type HospitalSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    nameEn?: boolean
    address?: boolean
    phone?: boolean
    email?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["hospital"]>

  export type HospitalSelectScalar = {
    id?: boolean
    code?: boolean
    name?: boolean
    nameEn?: boolean
    address?: boolean
    phone?: boolean
    email?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type HospitalOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "name" | "nameEn" | "address" | "phone" | "email" | "createdAt" | "updatedAt", ExtArgs["result"]["hospital"]>
  export type HospitalInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    departments?: boolean | Hospital$departmentsArgs<ExtArgs>
    users?: boolean | Hospital$usersArgs<ExtArgs>
    _count?: boolean | HospitalCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type HospitalIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type HospitalIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $HospitalPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Hospital"
    objects: {
      departments: Prisma.$DepartmentPayload<ExtArgs>[]
      users: Prisma.$UserPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      code: string
      name: string
      nameEn: string | null
      address: string | null
      phone: string | null
      email: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["hospital"]>
    composites: {}
  }

  type HospitalGetPayload<S extends boolean | null | undefined | HospitalDefaultArgs> = $Result.GetResult<Prisma.$HospitalPayload, S>

  type HospitalCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<HospitalFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: HospitalCountAggregateInputType | true
    }

  export interface HospitalDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Hospital'], meta: { name: 'Hospital' } }
    /**
     * Find zero or one Hospital that matches the filter.
     * @param {HospitalFindUniqueArgs} args - Arguments to find a Hospital
     * @example
     * // Get one Hospital
     * const hospital = await prisma.hospital.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends HospitalFindUniqueArgs>(args: SelectSubset<T, HospitalFindUniqueArgs<ExtArgs>>): Prisma__HospitalClient<$Result.GetResult<Prisma.$HospitalPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Hospital that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {HospitalFindUniqueOrThrowArgs} args - Arguments to find a Hospital
     * @example
     * // Get one Hospital
     * const hospital = await prisma.hospital.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends HospitalFindUniqueOrThrowArgs>(args: SelectSubset<T, HospitalFindUniqueOrThrowArgs<ExtArgs>>): Prisma__HospitalClient<$Result.GetResult<Prisma.$HospitalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Hospital that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HospitalFindFirstArgs} args - Arguments to find a Hospital
     * @example
     * // Get one Hospital
     * const hospital = await prisma.hospital.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends HospitalFindFirstArgs>(args?: SelectSubset<T, HospitalFindFirstArgs<ExtArgs>>): Prisma__HospitalClient<$Result.GetResult<Prisma.$HospitalPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Hospital that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HospitalFindFirstOrThrowArgs} args - Arguments to find a Hospital
     * @example
     * // Get one Hospital
     * const hospital = await prisma.hospital.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends HospitalFindFirstOrThrowArgs>(args?: SelectSubset<T, HospitalFindFirstOrThrowArgs<ExtArgs>>): Prisma__HospitalClient<$Result.GetResult<Prisma.$HospitalPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Hospitals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HospitalFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Hospitals
     * const hospitals = await prisma.hospital.findMany()
     * 
     * // Get first 10 Hospitals
     * const hospitals = await prisma.hospital.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const hospitalWithIdOnly = await prisma.hospital.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends HospitalFindManyArgs>(args?: SelectSubset<T, HospitalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HospitalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Hospital.
     * @param {HospitalCreateArgs} args - Arguments to create a Hospital.
     * @example
     * // Create one Hospital
     * const Hospital = await prisma.hospital.create({
     *   data: {
     *     // ... data to create a Hospital
     *   }
     * })
     * 
     */
    create<T extends HospitalCreateArgs>(args: SelectSubset<T, HospitalCreateArgs<ExtArgs>>): Prisma__HospitalClient<$Result.GetResult<Prisma.$HospitalPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Hospitals.
     * @param {HospitalCreateManyArgs} args - Arguments to create many Hospitals.
     * @example
     * // Create many Hospitals
     * const hospital = await prisma.hospital.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends HospitalCreateManyArgs>(args?: SelectSubset<T, HospitalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Hospitals and returns the data saved in the database.
     * @param {HospitalCreateManyAndReturnArgs} args - Arguments to create many Hospitals.
     * @example
     * // Create many Hospitals
     * const hospital = await prisma.hospital.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Hospitals and only return the `id`
     * const hospitalWithIdOnly = await prisma.hospital.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends HospitalCreateManyAndReturnArgs>(args?: SelectSubset<T, HospitalCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HospitalPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Hospital.
     * @param {HospitalDeleteArgs} args - Arguments to delete one Hospital.
     * @example
     * // Delete one Hospital
     * const Hospital = await prisma.hospital.delete({
     *   where: {
     *     // ... filter to delete one Hospital
     *   }
     * })
     * 
     */
    delete<T extends HospitalDeleteArgs>(args: SelectSubset<T, HospitalDeleteArgs<ExtArgs>>): Prisma__HospitalClient<$Result.GetResult<Prisma.$HospitalPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Hospital.
     * @param {HospitalUpdateArgs} args - Arguments to update one Hospital.
     * @example
     * // Update one Hospital
     * const hospital = await prisma.hospital.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends HospitalUpdateArgs>(args: SelectSubset<T, HospitalUpdateArgs<ExtArgs>>): Prisma__HospitalClient<$Result.GetResult<Prisma.$HospitalPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Hospitals.
     * @param {HospitalDeleteManyArgs} args - Arguments to filter Hospitals to delete.
     * @example
     * // Delete a few Hospitals
     * const { count } = await prisma.hospital.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends HospitalDeleteManyArgs>(args?: SelectSubset<T, HospitalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Hospitals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HospitalUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Hospitals
     * const hospital = await prisma.hospital.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends HospitalUpdateManyArgs>(args: SelectSubset<T, HospitalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Hospitals and returns the data updated in the database.
     * @param {HospitalUpdateManyAndReturnArgs} args - Arguments to update many Hospitals.
     * @example
     * // Update many Hospitals
     * const hospital = await prisma.hospital.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Hospitals and only return the `id`
     * const hospitalWithIdOnly = await prisma.hospital.updateManyAndReturn({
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
    updateManyAndReturn<T extends HospitalUpdateManyAndReturnArgs>(args: SelectSubset<T, HospitalUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HospitalPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Hospital.
     * @param {HospitalUpsertArgs} args - Arguments to update or create a Hospital.
     * @example
     * // Update or create a Hospital
     * const hospital = await prisma.hospital.upsert({
     *   create: {
     *     // ... data to create a Hospital
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Hospital we want to update
     *   }
     * })
     */
    upsert<T extends HospitalUpsertArgs>(args: SelectSubset<T, HospitalUpsertArgs<ExtArgs>>): Prisma__HospitalClient<$Result.GetResult<Prisma.$HospitalPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Hospitals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HospitalCountArgs} args - Arguments to filter Hospitals to count.
     * @example
     * // Count the number of Hospitals
     * const count = await prisma.hospital.count({
     *   where: {
     *     // ... the filter for the Hospitals we want to count
     *   }
     * })
    **/
    count<T extends HospitalCountArgs>(
      args?: Subset<T, HospitalCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], HospitalCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Hospital.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HospitalAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends HospitalAggregateArgs>(args: Subset<T, HospitalAggregateArgs>): Prisma.PrismaPromise<GetHospitalAggregateType<T>>

    /**
     * Group by Hospital.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HospitalGroupByArgs} args - Group by arguments.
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
      T extends HospitalGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: HospitalGroupByArgs['orderBy'] }
        : { orderBy?: HospitalGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, HospitalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHospitalGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Hospital model
   */
  readonly fields: HospitalFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Hospital.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__HospitalClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    departments<T extends Hospital$departmentsArgs<ExtArgs> = {}>(args?: Subset<T, Hospital$departmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    users<T extends Hospital$usersArgs<ExtArgs> = {}>(args?: Subset<T, Hospital$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Hospital model
   */
  interface HospitalFieldRefs {
    readonly id: FieldRef<"Hospital", 'Int'>
    readonly code: FieldRef<"Hospital", 'String'>
    readonly name: FieldRef<"Hospital", 'String'>
    readonly nameEn: FieldRef<"Hospital", 'String'>
    readonly address: FieldRef<"Hospital", 'String'>
    readonly phone: FieldRef<"Hospital", 'String'>
    readonly email: FieldRef<"Hospital", 'String'>
    readonly createdAt: FieldRef<"Hospital", 'DateTime'>
    readonly updatedAt: FieldRef<"Hospital", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Hospital findUnique
   */
  export type HospitalFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Hospital
     */
    select?: HospitalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Hospital
     */
    omit?: HospitalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HospitalInclude<ExtArgs> | null
    /**
     * Filter, which Hospital to fetch.
     */
    where: HospitalWhereUniqueInput
  }

  /**
   * Hospital findUniqueOrThrow
   */
  export type HospitalFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Hospital
     */
    select?: HospitalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Hospital
     */
    omit?: HospitalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HospitalInclude<ExtArgs> | null
    /**
     * Filter, which Hospital to fetch.
     */
    where: HospitalWhereUniqueInput
  }

  /**
   * Hospital findFirst
   */
  export type HospitalFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Hospital
     */
    select?: HospitalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Hospital
     */
    omit?: HospitalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HospitalInclude<ExtArgs> | null
    /**
     * Filter, which Hospital to fetch.
     */
    where?: HospitalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Hospitals to fetch.
     */
    orderBy?: HospitalOrderByWithRelationInput | HospitalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Hospitals.
     */
    cursor?: HospitalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Hospitals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Hospitals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Hospitals.
     */
    distinct?: HospitalScalarFieldEnum | HospitalScalarFieldEnum[]
  }

  /**
   * Hospital findFirstOrThrow
   */
  export type HospitalFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Hospital
     */
    select?: HospitalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Hospital
     */
    omit?: HospitalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HospitalInclude<ExtArgs> | null
    /**
     * Filter, which Hospital to fetch.
     */
    where?: HospitalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Hospitals to fetch.
     */
    orderBy?: HospitalOrderByWithRelationInput | HospitalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Hospitals.
     */
    cursor?: HospitalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Hospitals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Hospitals.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Hospitals.
     */
    distinct?: HospitalScalarFieldEnum | HospitalScalarFieldEnum[]
  }

  /**
   * Hospital findMany
   */
  export type HospitalFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Hospital
     */
    select?: HospitalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Hospital
     */
    omit?: HospitalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HospitalInclude<ExtArgs> | null
    /**
     * Filter, which Hospitals to fetch.
     */
    where?: HospitalWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Hospitals to fetch.
     */
    orderBy?: HospitalOrderByWithRelationInput | HospitalOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Hospitals.
     */
    cursor?: HospitalWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Hospitals from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Hospitals.
     */
    skip?: number
    distinct?: HospitalScalarFieldEnum | HospitalScalarFieldEnum[]
  }

  /**
   * Hospital create
   */
  export type HospitalCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Hospital
     */
    select?: HospitalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Hospital
     */
    omit?: HospitalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HospitalInclude<ExtArgs> | null
    /**
     * The data needed to create a Hospital.
     */
    data: XOR<HospitalCreateInput, HospitalUncheckedCreateInput>
  }

  /**
   * Hospital createMany
   */
  export type HospitalCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Hospitals.
     */
    data: HospitalCreateManyInput | HospitalCreateManyInput[]
  }

  /**
   * Hospital createManyAndReturn
   */
  export type HospitalCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Hospital
     */
    select?: HospitalSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Hospital
     */
    omit?: HospitalOmit<ExtArgs> | null
    /**
     * The data used to create many Hospitals.
     */
    data: HospitalCreateManyInput | HospitalCreateManyInput[]
  }

  /**
   * Hospital update
   */
  export type HospitalUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Hospital
     */
    select?: HospitalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Hospital
     */
    omit?: HospitalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HospitalInclude<ExtArgs> | null
    /**
     * The data needed to update a Hospital.
     */
    data: XOR<HospitalUpdateInput, HospitalUncheckedUpdateInput>
    /**
     * Choose, which Hospital to update.
     */
    where: HospitalWhereUniqueInput
  }

  /**
   * Hospital updateMany
   */
  export type HospitalUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Hospitals.
     */
    data: XOR<HospitalUpdateManyMutationInput, HospitalUncheckedUpdateManyInput>
    /**
     * Filter which Hospitals to update
     */
    where?: HospitalWhereInput
    /**
     * Limit how many Hospitals to update.
     */
    limit?: number
  }

  /**
   * Hospital updateManyAndReturn
   */
  export type HospitalUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Hospital
     */
    select?: HospitalSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Hospital
     */
    omit?: HospitalOmit<ExtArgs> | null
    /**
     * The data used to update Hospitals.
     */
    data: XOR<HospitalUpdateManyMutationInput, HospitalUncheckedUpdateManyInput>
    /**
     * Filter which Hospitals to update
     */
    where?: HospitalWhereInput
    /**
     * Limit how many Hospitals to update.
     */
    limit?: number
  }

  /**
   * Hospital upsert
   */
  export type HospitalUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Hospital
     */
    select?: HospitalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Hospital
     */
    omit?: HospitalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HospitalInclude<ExtArgs> | null
    /**
     * The filter to search for the Hospital to update in case it exists.
     */
    where: HospitalWhereUniqueInput
    /**
     * In case the Hospital found by the `where` argument doesn't exist, create a new Hospital with this data.
     */
    create: XOR<HospitalCreateInput, HospitalUncheckedCreateInput>
    /**
     * In case the Hospital was found with the provided `where` argument, update it with this data.
     */
    update: XOR<HospitalUpdateInput, HospitalUncheckedUpdateInput>
  }

  /**
   * Hospital delete
   */
  export type HospitalDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Hospital
     */
    select?: HospitalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Hospital
     */
    omit?: HospitalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HospitalInclude<ExtArgs> | null
    /**
     * Filter which Hospital to delete.
     */
    where: HospitalWhereUniqueInput
  }

  /**
   * Hospital deleteMany
   */
  export type HospitalDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Hospitals to delete
     */
    where?: HospitalWhereInput
    /**
     * Limit how many Hospitals to delete.
     */
    limit?: number
  }

  /**
   * Hospital.departments
   */
  export type Hospital$departmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentInclude<ExtArgs> | null
    where?: DepartmentWhereInput
    orderBy?: DepartmentOrderByWithRelationInput | DepartmentOrderByWithRelationInput[]
    cursor?: DepartmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DepartmentScalarFieldEnum | DepartmentScalarFieldEnum[]
  }

  /**
   * Hospital.users
   */
  export type Hospital$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Hospital without action
   */
  export type HospitalDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Hospital
     */
    select?: HospitalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Hospital
     */
    omit?: HospitalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HospitalInclude<ExtArgs> | null
  }


  /**
   * Model Department
   */

  export type AggregateDepartment = {
    _count: DepartmentCountAggregateOutputType | null
    _avg: DepartmentAvgAggregateOutputType | null
    _sum: DepartmentSumAggregateOutputType | null
    _min: DepartmentMinAggregateOutputType | null
    _max: DepartmentMaxAggregateOutputType | null
  }

  export type DepartmentAvgAggregateOutputType = {
    id: number | null
    hospitalId: number | null
    parentId: number | null
  }

  export type DepartmentSumAggregateOutputType = {
    id: number | null
    hospitalId: number | null
    parentId: number | null
  }

  export type DepartmentMinAggregateOutputType = {
    id: number | null
    code: string | null
    name: string | null
    nameEn: string | null
    description: string | null
    hospitalId: number | null
    parentId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DepartmentMaxAggregateOutputType = {
    id: number | null
    code: string | null
    name: string | null
    nameEn: string | null
    description: string | null
    hospitalId: number | null
    parentId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DepartmentCountAggregateOutputType = {
    id: number
    code: number
    name: number
    nameEn: number
    description: number
    hospitalId: number
    parentId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type DepartmentAvgAggregateInputType = {
    id?: true
    hospitalId?: true
    parentId?: true
  }

  export type DepartmentSumAggregateInputType = {
    id?: true
    hospitalId?: true
    parentId?: true
  }

  export type DepartmentMinAggregateInputType = {
    id?: true
    code?: true
    name?: true
    nameEn?: true
    description?: true
    hospitalId?: true
    parentId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DepartmentMaxAggregateInputType = {
    id?: true
    code?: true
    name?: true
    nameEn?: true
    description?: true
    hospitalId?: true
    parentId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DepartmentCountAggregateInputType = {
    id?: true
    code?: true
    name?: true
    nameEn?: true
    description?: true
    hospitalId?: true
    parentId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type DepartmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Department to aggregate.
     */
    where?: DepartmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Departments to fetch.
     */
    orderBy?: DepartmentOrderByWithRelationInput | DepartmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DepartmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Departments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Departments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Departments
    **/
    _count?: true | DepartmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: DepartmentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: DepartmentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DepartmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DepartmentMaxAggregateInputType
  }

  export type GetDepartmentAggregateType<T extends DepartmentAggregateArgs> = {
        [P in keyof T & keyof AggregateDepartment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDepartment[P]>
      : GetScalarType<T[P], AggregateDepartment[P]>
  }




  export type DepartmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DepartmentWhereInput
    orderBy?: DepartmentOrderByWithAggregationInput | DepartmentOrderByWithAggregationInput[]
    by: DepartmentScalarFieldEnum[] | DepartmentScalarFieldEnum
    having?: DepartmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DepartmentCountAggregateInputType | true
    _avg?: DepartmentAvgAggregateInputType
    _sum?: DepartmentSumAggregateInputType
    _min?: DepartmentMinAggregateInputType
    _max?: DepartmentMaxAggregateInputType
  }

  export type DepartmentGroupByOutputType = {
    id: number
    code: string
    name: string
    nameEn: string | null
    description: string | null
    hospitalId: number
    parentId: number | null
    createdAt: Date
    updatedAt: Date
    _count: DepartmentCountAggregateOutputType | null
    _avg: DepartmentAvgAggregateOutputType | null
    _sum: DepartmentSumAggregateOutputType | null
    _min: DepartmentMinAggregateOutputType | null
    _max: DepartmentMaxAggregateOutputType | null
  }

  type GetDepartmentGroupByPayload<T extends DepartmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DepartmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DepartmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DepartmentGroupByOutputType[P]>
            : GetScalarType<T[P], DepartmentGroupByOutputType[P]>
        }
      >
    >


  export type DepartmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    nameEn?: boolean
    description?: boolean
    hospitalId?: boolean
    parentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    hospital?: boolean | HospitalDefaultArgs<ExtArgs>
    parent?: boolean | Department$parentArgs<ExtArgs>
    children?: boolean | Department$childrenArgs<ExtArgs>
    kpis?: boolean | Department$kpisArgs<ExtArgs>
    users?: boolean | Department$usersArgs<ExtArgs>
    kpiResults?: boolean | Department$kpiResultsArgs<ExtArgs>
    _count?: boolean | DepartmentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["department"]>

  export type DepartmentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    nameEn?: boolean
    description?: boolean
    hospitalId?: boolean
    parentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    hospital?: boolean | HospitalDefaultArgs<ExtArgs>
    parent?: boolean | Department$parentArgs<ExtArgs>
  }, ExtArgs["result"]["department"]>

  export type DepartmentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    nameEn?: boolean
    description?: boolean
    hospitalId?: boolean
    parentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    hospital?: boolean | HospitalDefaultArgs<ExtArgs>
    parent?: boolean | Department$parentArgs<ExtArgs>
  }, ExtArgs["result"]["department"]>

  export type DepartmentSelectScalar = {
    id?: boolean
    code?: boolean
    name?: boolean
    nameEn?: boolean
    description?: boolean
    hospitalId?: boolean
    parentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type DepartmentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "name" | "nameEn" | "description" | "hospitalId" | "parentId" | "createdAt" | "updatedAt", ExtArgs["result"]["department"]>
  export type DepartmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    hospital?: boolean | HospitalDefaultArgs<ExtArgs>
    parent?: boolean | Department$parentArgs<ExtArgs>
    children?: boolean | Department$childrenArgs<ExtArgs>
    kpis?: boolean | Department$kpisArgs<ExtArgs>
    users?: boolean | Department$usersArgs<ExtArgs>
    kpiResults?: boolean | Department$kpiResultsArgs<ExtArgs>
    _count?: boolean | DepartmentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DepartmentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    hospital?: boolean | HospitalDefaultArgs<ExtArgs>
    parent?: boolean | Department$parentArgs<ExtArgs>
  }
  export type DepartmentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    hospital?: boolean | HospitalDefaultArgs<ExtArgs>
    parent?: boolean | Department$parentArgs<ExtArgs>
  }

  export type $DepartmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Department"
    objects: {
      hospital: Prisma.$HospitalPayload<ExtArgs>
      parent: Prisma.$DepartmentPayload<ExtArgs> | null
      children: Prisma.$DepartmentPayload<ExtArgs>[]
      kpis: Prisma.$KpiPayload<ExtArgs>[]
      users: Prisma.$UserPayload<ExtArgs>[]
      kpiResults: Prisma.$KpiResultPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      code: string
      name: string
      nameEn: string | null
      description: string | null
      hospitalId: number
      parentId: number | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["department"]>
    composites: {}
  }

  type DepartmentGetPayload<S extends boolean | null | undefined | DepartmentDefaultArgs> = $Result.GetResult<Prisma.$DepartmentPayload, S>

  type DepartmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DepartmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DepartmentCountAggregateInputType | true
    }

  export interface DepartmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Department'], meta: { name: 'Department' } }
    /**
     * Find zero or one Department that matches the filter.
     * @param {DepartmentFindUniqueArgs} args - Arguments to find a Department
     * @example
     * // Get one Department
     * const department = await prisma.department.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DepartmentFindUniqueArgs>(args: SelectSubset<T, DepartmentFindUniqueArgs<ExtArgs>>): Prisma__DepartmentClient<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Department that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DepartmentFindUniqueOrThrowArgs} args - Arguments to find a Department
     * @example
     * // Get one Department
     * const department = await prisma.department.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DepartmentFindUniqueOrThrowArgs>(args: SelectSubset<T, DepartmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DepartmentClient<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Department that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentFindFirstArgs} args - Arguments to find a Department
     * @example
     * // Get one Department
     * const department = await prisma.department.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DepartmentFindFirstArgs>(args?: SelectSubset<T, DepartmentFindFirstArgs<ExtArgs>>): Prisma__DepartmentClient<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Department that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentFindFirstOrThrowArgs} args - Arguments to find a Department
     * @example
     * // Get one Department
     * const department = await prisma.department.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DepartmentFindFirstOrThrowArgs>(args?: SelectSubset<T, DepartmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__DepartmentClient<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Departments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Departments
     * const departments = await prisma.department.findMany()
     * 
     * // Get first 10 Departments
     * const departments = await prisma.department.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const departmentWithIdOnly = await prisma.department.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DepartmentFindManyArgs>(args?: SelectSubset<T, DepartmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Department.
     * @param {DepartmentCreateArgs} args - Arguments to create a Department.
     * @example
     * // Create one Department
     * const Department = await prisma.department.create({
     *   data: {
     *     // ... data to create a Department
     *   }
     * })
     * 
     */
    create<T extends DepartmentCreateArgs>(args: SelectSubset<T, DepartmentCreateArgs<ExtArgs>>): Prisma__DepartmentClient<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Departments.
     * @param {DepartmentCreateManyArgs} args - Arguments to create many Departments.
     * @example
     * // Create many Departments
     * const department = await prisma.department.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DepartmentCreateManyArgs>(args?: SelectSubset<T, DepartmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Departments and returns the data saved in the database.
     * @param {DepartmentCreateManyAndReturnArgs} args - Arguments to create many Departments.
     * @example
     * // Create many Departments
     * const department = await prisma.department.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Departments and only return the `id`
     * const departmentWithIdOnly = await prisma.department.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DepartmentCreateManyAndReturnArgs>(args?: SelectSubset<T, DepartmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Department.
     * @param {DepartmentDeleteArgs} args - Arguments to delete one Department.
     * @example
     * // Delete one Department
     * const Department = await prisma.department.delete({
     *   where: {
     *     // ... filter to delete one Department
     *   }
     * })
     * 
     */
    delete<T extends DepartmentDeleteArgs>(args: SelectSubset<T, DepartmentDeleteArgs<ExtArgs>>): Prisma__DepartmentClient<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Department.
     * @param {DepartmentUpdateArgs} args - Arguments to update one Department.
     * @example
     * // Update one Department
     * const department = await prisma.department.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DepartmentUpdateArgs>(args: SelectSubset<T, DepartmentUpdateArgs<ExtArgs>>): Prisma__DepartmentClient<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Departments.
     * @param {DepartmentDeleteManyArgs} args - Arguments to filter Departments to delete.
     * @example
     * // Delete a few Departments
     * const { count } = await prisma.department.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DepartmentDeleteManyArgs>(args?: SelectSubset<T, DepartmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Departments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Departments
     * const department = await prisma.department.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DepartmentUpdateManyArgs>(args: SelectSubset<T, DepartmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Departments and returns the data updated in the database.
     * @param {DepartmentUpdateManyAndReturnArgs} args - Arguments to update many Departments.
     * @example
     * // Update many Departments
     * const department = await prisma.department.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Departments and only return the `id`
     * const departmentWithIdOnly = await prisma.department.updateManyAndReturn({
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
    updateManyAndReturn<T extends DepartmentUpdateManyAndReturnArgs>(args: SelectSubset<T, DepartmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Department.
     * @param {DepartmentUpsertArgs} args - Arguments to update or create a Department.
     * @example
     * // Update or create a Department
     * const department = await prisma.department.upsert({
     *   create: {
     *     // ... data to create a Department
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Department we want to update
     *   }
     * })
     */
    upsert<T extends DepartmentUpsertArgs>(args: SelectSubset<T, DepartmentUpsertArgs<ExtArgs>>): Prisma__DepartmentClient<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Departments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentCountArgs} args - Arguments to filter Departments to count.
     * @example
     * // Count the number of Departments
     * const count = await prisma.department.count({
     *   where: {
     *     // ... the filter for the Departments we want to count
     *   }
     * })
    **/
    count<T extends DepartmentCountArgs>(
      args?: Subset<T, DepartmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DepartmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Department.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends DepartmentAggregateArgs>(args: Subset<T, DepartmentAggregateArgs>): Prisma.PrismaPromise<GetDepartmentAggregateType<T>>

    /**
     * Group by Department.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DepartmentGroupByArgs} args - Group by arguments.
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
      T extends DepartmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DepartmentGroupByArgs['orderBy'] }
        : { orderBy?: DepartmentGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, DepartmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDepartmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Department model
   */
  readonly fields: DepartmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Department.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DepartmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    hospital<T extends HospitalDefaultArgs<ExtArgs> = {}>(args?: Subset<T, HospitalDefaultArgs<ExtArgs>>): Prisma__HospitalClient<$Result.GetResult<Prisma.$HospitalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    parent<T extends Department$parentArgs<ExtArgs> = {}>(args?: Subset<T, Department$parentArgs<ExtArgs>>): Prisma__DepartmentClient<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    children<T extends Department$childrenArgs<ExtArgs> = {}>(args?: Subset<T, Department$childrenArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    kpis<T extends Department$kpisArgs<ExtArgs> = {}>(args?: Subset<T, Department$kpisArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    users<T extends Department$usersArgs<ExtArgs> = {}>(args?: Subset<T, Department$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    kpiResults<T extends Department$kpiResultsArgs<ExtArgs> = {}>(args?: Subset<T, Department$kpiResultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Department model
   */
  interface DepartmentFieldRefs {
    readonly id: FieldRef<"Department", 'Int'>
    readonly code: FieldRef<"Department", 'String'>
    readonly name: FieldRef<"Department", 'String'>
    readonly nameEn: FieldRef<"Department", 'String'>
    readonly description: FieldRef<"Department", 'String'>
    readonly hospitalId: FieldRef<"Department", 'Int'>
    readonly parentId: FieldRef<"Department", 'Int'>
    readonly createdAt: FieldRef<"Department", 'DateTime'>
    readonly updatedAt: FieldRef<"Department", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Department findUnique
   */
  export type DepartmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentInclude<ExtArgs> | null
    /**
     * Filter, which Department to fetch.
     */
    where: DepartmentWhereUniqueInput
  }

  /**
   * Department findUniqueOrThrow
   */
  export type DepartmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentInclude<ExtArgs> | null
    /**
     * Filter, which Department to fetch.
     */
    where: DepartmentWhereUniqueInput
  }

  /**
   * Department findFirst
   */
  export type DepartmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentInclude<ExtArgs> | null
    /**
     * Filter, which Department to fetch.
     */
    where?: DepartmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Departments to fetch.
     */
    orderBy?: DepartmentOrderByWithRelationInput | DepartmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Departments.
     */
    cursor?: DepartmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Departments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Departments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Departments.
     */
    distinct?: DepartmentScalarFieldEnum | DepartmentScalarFieldEnum[]
  }

  /**
   * Department findFirstOrThrow
   */
  export type DepartmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentInclude<ExtArgs> | null
    /**
     * Filter, which Department to fetch.
     */
    where?: DepartmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Departments to fetch.
     */
    orderBy?: DepartmentOrderByWithRelationInput | DepartmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Departments.
     */
    cursor?: DepartmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Departments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Departments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Departments.
     */
    distinct?: DepartmentScalarFieldEnum | DepartmentScalarFieldEnum[]
  }

  /**
   * Department findMany
   */
  export type DepartmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentInclude<ExtArgs> | null
    /**
     * Filter, which Departments to fetch.
     */
    where?: DepartmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Departments to fetch.
     */
    orderBy?: DepartmentOrderByWithRelationInput | DepartmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Departments.
     */
    cursor?: DepartmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Departments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Departments.
     */
    skip?: number
    distinct?: DepartmentScalarFieldEnum | DepartmentScalarFieldEnum[]
  }

  /**
   * Department create
   */
  export type DepartmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentInclude<ExtArgs> | null
    /**
     * The data needed to create a Department.
     */
    data: XOR<DepartmentCreateInput, DepartmentUncheckedCreateInput>
  }

  /**
   * Department createMany
   */
  export type DepartmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Departments.
     */
    data: DepartmentCreateManyInput | DepartmentCreateManyInput[]
  }

  /**
   * Department createManyAndReturn
   */
  export type DepartmentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * The data used to create many Departments.
     */
    data: DepartmentCreateManyInput | DepartmentCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Department update
   */
  export type DepartmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentInclude<ExtArgs> | null
    /**
     * The data needed to update a Department.
     */
    data: XOR<DepartmentUpdateInput, DepartmentUncheckedUpdateInput>
    /**
     * Choose, which Department to update.
     */
    where: DepartmentWhereUniqueInput
  }

  /**
   * Department updateMany
   */
  export type DepartmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Departments.
     */
    data: XOR<DepartmentUpdateManyMutationInput, DepartmentUncheckedUpdateManyInput>
    /**
     * Filter which Departments to update
     */
    where?: DepartmentWhereInput
    /**
     * Limit how many Departments to update.
     */
    limit?: number
  }

  /**
   * Department updateManyAndReturn
   */
  export type DepartmentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * The data used to update Departments.
     */
    data: XOR<DepartmentUpdateManyMutationInput, DepartmentUncheckedUpdateManyInput>
    /**
     * Filter which Departments to update
     */
    where?: DepartmentWhereInput
    /**
     * Limit how many Departments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Department upsert
   */
  export type DepartmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentInclude<ExtArgs> | null
    /**
     * The filter to search for the Department to update in case it exists.
     */
    where: DepartmentWhereUniqueInput
    /**
     * In case the Department found by the `where` argument doesn't exist, create a new Department with this data.
     */
    create: XOR<DepartmentCreateInput, DepartmentUncheckedCreateInput>
    /**
     * In case the Department was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DepartmentUpdateInput, DepartmentUncheckedUpdateInput>
  }

  /**
   * Department delete
   */
  export type DepartmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentInclude<ExtArgs> | null
    /**
     * Filter which Department to delete.
     */
    where: DepartmentWhereUniqueInput
  }

  /**
   * Department deleteMany
   */
  export type DepartmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Departments to delete
     */
    where?: DepartmentWhereInput
    /**
     * Limit how many Departments to delete.
     */
    limit?: number
  }

  /**
   * Department.parent
   */
  export type Department$parentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentInclude<ExtArgs> | null
    where?: DepartmentWhereInput
  }

  /**
   * Department.children
   */
  export type Department$childrenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentInclude<ExtArgs> | null
    where?: DepartmentWhereInput
    orderBy?: DepartmentOrderByWithRelationInput | DepartmentOrderByWithRelationInput[]
    cursor?: DepartmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DepartmentScalarFieldEnum | DepartmentScalarFieldEnum[]
  }

  /**
   * Department.kpis
   */
  export type Department$kpisArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kpi
     */
    select?: KpiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kpi
     */
    omit?: KpiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiInclude<ExtArgs> | null
    where?: KpiWhereInput
    orderBy?: KpiOrderByWithRelationInput | KpiOrderByWithRelationInput[]
    cursor?: KpiWhereUniqueInput
    take?: number
    skip?: number
    distinct?: KpiScalarFieldEnum | KpiScalarFieldEnum[]
  }

  /**
   * Department.users
   */
  export type Department$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Department.kpiResults
   */
  export type Department$kpiResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiResult
     */
    select?: KpiResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiResult
     */
    omit?: KpiResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiResultInclude<ExtArgs> | null
    where?: KpiResultWhereInput
    orderBy?: KpiResultOrderByWithRelationInput | KpiResultOrderByWithRelationInput[]
    cursor?: KpiResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: KpiResultScalarFieldEnum | KpiResultScalarFieldEnum[]
  }

  /**
   * Department without action
   */
  export type DepartmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentInclude<ExtArgs> | null
  }


  /**
   * Model KpiCategory
   */

  export type AggregateKpiCategory = {
    _count: KpiCategoryCountAggregateOutputType | null
    _avg: KpiCategoryAvgAggregateOutputType | null
    _sum: KpiCategorySumAggregateOutputType | null
    _min: KpiCategoryMinAggregateOutputType | null
    _max: KpiCategoryMaxAggregateOutputType | null
  }

  export type KpiCategoryAvgAggregateOutputType = {
    id: number | null
    sortOrder: number | null
  }

  export type KpiCategorySumAggregateOutputType = {
    id: number | null
    sortOrder: number | null
  }

  export type KpiCategoryMinAggregateOutputType = {
    id: number | null
    code: string | null
    name: string | null
    nameEn: string | null
    description: string | null
    sortOrder: number | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type KpiCategoryMaxAggregateOutputType = {
    id: number | null
    code: string | null
    name: string | null
    nameEn: string | null
    description: string | null
    sortOrder: number | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type KpiCategoryCountAggregateOutputType = {
    id: number
    code: number
    name: number
    nameEn: number
    description: number
    sortOrder: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type KpiCategoryAvgAggregateInputType = {
    id?: true
    sortOrder?: true
  }

  export type KpiCategorySumAggregateInputType = {
    id?: true
    sortOrder?: true
  }

  export type KpiCategoryMinAggregateInputType = {
    id?: true
    code?: true
    name?: true
    nameEn?: true
    description?: true
    sortOrder?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type KpiCategoryMaxAggregateInputType = {
    id?: true
    code?: true
    name?: true
    nameEn?: true
    description?: true
    sortOrder?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type KpiCategoryCountAggregateInputType = {
    id?: true
    code?: true
    name?: true
    nameEn?: true
    description?: true
    sortOrder?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type KpiCategoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which KpiCategory to aggregate.
     */
    where?: KpiCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KpiCategories to fetch.
     */
    orderBy?: KpiCategoryOrderByWithRelationInput | KpiCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: KpiCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KpiCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KpiCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned KpiCategories
    **/
    _count?: true | KpiCategoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: KpiCategoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: KpiCategorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: KpiCategoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: KpiCategoryMaxAggregateInputType
  }

  export type GetKpiCategoryAggregateType<T extends KpiCategoryAggregateArgs> = {
        [P in keyof T & keyof AggregateKpiCategory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateKpiCategory[P]>
      : GetScalarType<T[P], AggregateKpiCategory[P]>
  }




  export type KpiCategoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KpiCategoryWhereInput
    orderBy?: KpiCategoryOrderByWithAggregationInput | KpiCategoryOrderByWithAggregationInput[]
    by: KpiCategoryScalarFieldEnum[] | KpiCategoryScalarFieldEnum
    having?: KpiCategoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: KpiCategoryCountAggregateInputType | true
    _avg?: KpiCategoryAvgAggregateInputType
    _sum?: KpiCategorySumAggregateInputType
    _min?: KpiCategoryMinAggregateInputType
    _max?: KpiCategoryMaxAggregateInputType
  }

  export type KpiCategoryGroupByOutputType = {
    id: number
    code: string
    name: string
    nameEn: string | null
    description: string | null
    sortOrder: number
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: KpiCategoryCountAggregateOutputType | null
    _avg: KpiCategoryAvgAggregateOutputType | null
    _sum: KpiCategorySumAggregateOutputType | null
    _min: KpiCategoryMinAggregateOutputType | null
    _max: KpiCategoryMaxAggregateOutputType | null
  }

  type GetKpiCategoryGroupByPayload<T extends KpiCategoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<KpiCategoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof KpiCategoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], KpiCategoryGroupByOutputType[P]>
            : GetScalarType<T[P], KpiCategoryGroupByOutputType[P]>
        }
      >
    >


  export type KpiCategorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    nameEn?: boolean
    description?: boolean
    sortOrder?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    kpis?: boolean | KpiCategory$kpisArgs<ExtArgs>
    _count?: boolean | KpiCategoryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["kpiCategory"]>

  export type KpiCategorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    nameEn?: boolean
    description?: boolean
    sortOrder?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["kpiCategory"]>

  export type KpiCategorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    nameEn?: boolean
    description?: boolean
    sortOrder?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["kpiCategory"]>

  export type KpiCategorySelectScalar = {
    id?: boolean
    code?: boolean
    name?: boolean
    nameEn?: boolean
    description?: boolean
    sortOrder?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type KpiCategoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "name" | "nameEn" | "description" | "sortOrder" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["kpiCategory"]>
  export type KpiCategoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    kpis?: boolean | KpiCategory$kpisArgs<ExtArgs>
    _count?: boolean | KpiCategoryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type KpiCategoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type KpiCategoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $KpiCategoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "KpiCategory"
    objects: {
      kpis: Prisma.$KpiPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      code: string
      name: string
      nameEn: string | null
      description: string | null
      sortOrder: number
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["kpiCategory"]>
    composites: {}
  }

  type KpiCategoryGetPayload<S extends boolean | null | undefined | KpiCategoryDefaultArgs> = $Result.GetResult<Prisma.$KpiCategoryPayload, S>

  type KpiCategoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<KpiCategoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: KpiCategoryCountAggregateInputType | true
    }

  export interface KpiCategoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['KpiCategory'], meta: { name: 'KpiCategory' } }
    /**
     * Find zero or one KpiCategory that matches the filter.
     * @param {KpiCategoryFindUniqueArgs} args - Arguments to find a KpiCategory
     * @example
     * // Get one KpiCategory
     * const kpiCategory = await prisma.kpiCategory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends KpiCategoryFindUniqueArgs>(args: SelectSubset<T, KpiCategoryFindUniqueArgs<ExtArgs>>): Prisma__KpiCategoryClient<$Result.GetResult<Prisma.$KpiCategoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one KpiCategory that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {KpiCategoryFindUniqueOrThrowArgs} args - Arguments to find a KpiCategory
     * @example
     * // Get one KpiCategory
     * const kpiCategory = await prisma.kpiCategory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends KpiCategoryFindUniqueOrThrowArgs>(args: SelectSubset<T, KpiCategoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__KpiCategoryClient<$Result.GetResult<Prisma.$KpiCategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first KpiCategory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiCategoryFindFirstArgs} args - Arguments to find a KpiCategory
     * @example
     * // Get one KpiCategory
     * const kpiCategory = await prisma.kpiCategory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends KpiCategoryFindFirstArgs>(args?: SelectSubset<T, KpiCategoryFindFirstArgs<ExtArgs>>): Prisma__KpiCategoryClient<$Result.GetResult<Prisma.$KpiCategoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first KpiCategory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiCategoryFindFirstOrThrowArgs} args - Arguments to find a KpiCategory
     * @example
     * // Get one KpiCategory
     * const kpiCategory = await prisma.kpiCategory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends KpiCategoryFindFirstOrThrowArgs>(args?: SelectSubset<T, KpiCategoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__KpiCategoryClient<$Result.GetResult<Prisma.$KpiCategoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more KpiCategories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiCategoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all KpiCategories
     * const kpiCategories = await prisma.kpiCategory.findMany()
     * 
     * // Get first 10 KpiCategories
     * const kpiCategories = await prisma.kpiCategory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const kpiCategoryWithIdOnly = await prisma.kpiCategory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends KpiCategoryFindManyArgs>(args?: SelectSubset<T, KpiCategoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiCategoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a KpiCategory.
     * @param {KpiCategoryCreateArgs} args - Arguments to create a KpiCategory.
     * @example
     * // Create one KpiCategory
     * const KpiCategory = await prisma.kpiCategory.create({
     *   data: {
     *     // ... data to create a KpiCategory
     *   }
     * })
     * 
     */
    create<T extends KpiCategoryCreateArgs>(args: SelectSubset<T, KpiCategoryCreateArgs<ExtArgs>>): Prisma__KpiCategoryClient<$Result.GetResult<Prisma.$KpiCategoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many KpiCategories.
     * @param {KpiCategoryCreateManyArgs} args - Arguments to create many KpiCategories.
     * @example
     * // Create many KpiCategories
     * const kpiCategory = await prisma.kpiCategory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends KpiCategoryCreateManyArgs>(args?: SelectSubset<T, KpiCategoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many KpiCategories and returns the data saved in the database.
     * @param {KpiCategoryCreateManyAndReturnArgs} args - Arguments to create many KpiCategories.
     * @example
     * // Create many KpiCategories
     * const kpiCategory = await prisma.kpiCategory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many KpiCategories and only return the `id`
     * const kpiCategoryWithIdOnly = await prisma.kpiCategory.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends KpiCategoryCreateManyAndReturnArgs>(args?: SelectSubset<T, KpiCategoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiCategoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a KpiCategory.
     * @param {KpiCategoryDeleteArgs} args - Arguments to delete one KpiCategory.
     * @example
     * // Delete one KpiCategory
     * const KpiCategory = await prisma.kpiCategory.delete({
     *   where: {
     *     // ... filter to delete one KpiCategory
     *   }
     * })
     * 
     */
    delete<T extends KpiCategoryDeleteArgs>(args: SelectSubset<T, KpiCategoryDeleteArgs<ExtArgs>>): Prisma__KpiCategoryClient<$Result.GetResult<Prisma.$KpiCategoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one KpiCategory.
     * @param {KpiCategoryUpdateArgs} args - Arguments to update one KpiCategory.
     * @example
     * // Update one KpiCategory
     * const kpiCategory = await prisma.kpiCategory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends KpiCategoryUpdateArgs>(args: SelectSubset<T, KpiCategoryUpdateArgs<ExtArgs>>): Prisma__KpiCategoryClient<$Result.GetResult<Prisma.$KpiCategoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more KpiCategories.
     * @param {KpiCategoryDeleteManyArgs} args - Arguments to filter KpiCategories to delete.
     * @example
     * // Delete a few KpiCategories
     * const { count } = await prisma.kpiCategory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends KpiCategoryDeleteManyArgs>(args?: SelectSubset<T, KpiCategoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more KpiCategories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiCategoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many KpiCategories
     * const kpiCategory = await prisma.kpiCategory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends KpiCategoryUpdateManyArgs>(args: SelectSubset<T, KpiCategoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more KpiCategories and returns the data updated in the database.
     * @param {KpiCategoryUpdateManyAndReturnArgs} args - Arguments to update many KpiCategories.
     * @example
     * // Update many KpiCategories
     * const kpiCategory = await prisma.kpiCategory.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more KpiCategories and only return the `id`
     * const kpiCategoryWithIdOnly = await prisma.kpiCategory.updateManyAndReturn({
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
    updateManyAndReturn<T extends KpiCategoryUpdateManyAndReturnArgs>(args: SelectSubset<T, KpiCategoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiCategoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one KpiCategory.
     * @param {KpiCategoryUpsertArgs} args - Arguments to update or create a KpiCategory.
     * @example
     * // Update or create a KpiCategory
     * const kpiCategory = await prisma.kpiCategory.upsert({
     *   create: {
     *     // ... data to create a KpiCategory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the KpiCategory we want to update
     *   }
     * })
     */
    upsert<T extends KpiCategoryUpsertArgs>(args: SelectSubset<T, KpiCategoryUpsertArgs<ExtArgs>>): Prisma__KpiCategoryClient<$Result.GetResult<Prisma.$KpiCategoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of KpiCategories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiCategoryCountArgs} args - Arguments to filter KpiCategories to count.
     * @example
     * // Count the number of KpiCategories
     * const count = await prisma.kpiCategory.count({
     *   where: {
     *     // ... the filter for the KpiCategories we want to count
     *   }
     * })
    **/
    count<T extends KpiCategoryCountArgs>(
      args?: Subset<T, KpiCategoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], KpiCategoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a KpiCategory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiCategoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends KpiCategoryAggregateArgs>(args: Subset<T, KpiCategoryAggregateArgs>): Prisma.PrismaPromise<GetKpiCategoryAggregateType<T>>

    /**
     * Group by KpiCategory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiCategoryGroupByArgs} args - Group by arguments.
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
      T extends KpiCategoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: KpiCategoryGroupByArgs['orderBy'] }
        : { orderBy?: KpiCategoryGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, KpiCategoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetKpiCategoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the KpiCategory model
   */
  readonly fields: KpiCategoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for KpiCategory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__KpiCategoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    kpis<T extends KpiCategory$kpisArgs<ExtArgs> = {}>(args?: Subset<T, KpiCategory$kpisArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the KpiCategory model
   */
  interface KpiCategoryFieldRefs {
    readonly id: FieldRef<"KpiCategory", 'Int'>
    readonly code: FieldRef<"KpiCategory", 'String'>
    readonly name: FieldRef<"KpiCategory", 'String'>
    readonly nameEn: FieldRef<"KpiCategory", 'String'>
    readonly description: FieldRef<"KpiCategory", 'String'>
    readonly sortOrder: FieldRef<"KpiCategory", 'Int'>
    readonly isActive: FieldRef<"KpiCategory", 'Boolean'>
    readonly createdAt: FieldRef<"KpiCategory", 'DateTime'>
    readonly updatedAt: FieldRef<"KpiCategory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * KpiCategory findUnique
   */
  export type KpiCategoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiCategory
     */
    select?: KpiCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiCategory
     */
    omit?: KpiCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiCategoryInclude<ExtArgs> | null
    /**
     * Filter, which KpiCategory to fetch.
     */
    where: KpiCategoryWhereUniqueInput
  }

  /**
   * KpiCategory findUniqueOrThrow
   */
  export type KpiCategoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiCategory
     */
    select?: KpiCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiCategory
     */
    omit?: KpiCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiCategoryInclude<ExtArgs> | null
    /**
     * Filter, which KpiCategory to fetch.
     */
    where: KpiCategoryWhereUniqueInput
  }

  /**
   * KpiCategory findFirst
   */
  export type KpiCategoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiCategory
     */
    select?: KpiCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiCategory
     */
    omit?: KpiCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiCategoryInclude<ExtArgs> | null
    /**
     * Filter, which KpiCategory to fetch.
     */
    where?: KpiCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KpiCategories to fetch.
     */
    orderBy?: KpiCategoryOrderByWithRelationInput | KpiCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for KpiCategories.
     */
    cursor?: KpiCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KpiCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KpiCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KpiCategories.
     */
    distinct?: KpiCategoryScalarFieldEnum | KpiCategoryScalarFieldEnum[]
  }

  /**
   * KpiCategory findFirstOrThrow
   */
  export type KpiCategoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiCategory
     */
    select?: KpiCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiCategory
     */
    omit?: KpiCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiCategoryInclude<ExtArgs> | null
    /**
     * Filter, which KpiCategory to fetch.
     */
    where?: KpiCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KpiCategories to fetch.
     */
    orderBy?: KpiCategoryOrderByWithRelationInput | KpiCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for KpiCategories.
     */
    cursor?: KpiCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KpiCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KpiCategories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KpiCategories.
     */
    distinct?: KpiCategoryScalarFieldEnum | KpiCategoryScalarFieldEnum[]
  }

  /**
   * KpiCategory findMany
   */
  export type KpiCategoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiCategory
     */
    select?: KpiCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiCategory
     */
    omit?: KpiCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiCategoryInclude<ExtArgs> | null
    /**
     * Filter, which KpiCategories to fetch.
     */
    where?: KpiCategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KpiCategories to fetch.
     */
    orderBy?: KpiCategoryOrderByWithRelationInput | KpiCategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing KpiCategories.
     */
    cursor?: KpiCategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KpiCategories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KpiCategories.
     */
    skip?: number
    distinct?: KpiCategoryScalarFieldEnum | KpiCategoryScalarFieldEnum[]
  }

  /**
   * KpiCategory create
   */
  export type KpiCategoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiCategory
     */
    select?: KpiCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiCategory
     */
    omit?: KpiCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiCategoryInclude<ExtArgs> | null
    /**
     * The data needed to create a KpiCategory.
     */
    data: XOR<KpiCategoryCreateInput, KpiCategoryUncheckedCreateInput>
  }

  /**
   * KpiCategory createMany
   */
  export type KpiCategoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many KpiCategories.
     */
    data: KpiCategoryCreateManyInput | KpiCategoryCreateManyInput[]
  }

  /**
   * KpiCategory createManyAndReturn
   */
  export type KpiCategoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiCategory
     */
    select?: KpiCategorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the KpiCategory
     */
    omit?: KpiCategoryOmit<ExtArgs> | null
    /**
     * The data used to create many KpiCategories.
     */
    data: KpiCategoryCreateManyInput | KpiCategoryCreateManyInput[]
  }

  /**
   * KpiCategory update
   */
  export type KpiCategoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiCategory
     */
    select?: KpiCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiCategory
     */
    omit?: KpiCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiCategoryInclude<ExtArgs> | null
    /**
     * The data needed to update a KpiCategory.
     */
    data: XOR<KpiCategoryUpdateInput, KpiCategoryUncheckedUpdateInput>
    /**
     * Choose, which KpiCategory to update.
     */
    where: KpiCategoryWhereUniqueInput
  }

  /**
   * KpiCategory updateMany
   */
  export type KpiCategoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update KpiCategories.
     */
    data: XOR<KpiCategoryUpdateManyMutationInput, KpiCategoryUncheckedUpdateManyInput>
    /**
     * Filter which KpiCategories to update
     */
    where?: KpiCategoryWhereInput
    /**
     * Limit how many KpiCategories to update.
     */
    limit?: number
  }

  /**
   * KpiCategory updateManyAndReturn
   */
  export type KpiCategoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiCategory
     */
    select?: KpiCategorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the KpiCategory
     */
    omit?: KpiCategoryOmit<ExtArgs> | null
    /**
     * The data used to update KpiCategories.
     */
    data: XOR<KpiCategoryUpdateManyMutationInput, KpiCategoryUncheckedUpdateManyInput>
    /**
     * Filter which KpiCategories to update
     */
    where?: KpiCategoryWhereInput
    /**
     * Limit how many KpiCategories to update.
     */
    limit?: number
  }

  /**
   * KpiCategory upsert
   */
  export type KpiCategoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiCategory
     */
    select?: KpiCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiCategory
     */
    omit?: KpiCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiCategoryInclude<ExtArgs> | null
    /**
     * The filter to search for the KpiCategory to update in case it exists.
     */
    where: KpiCategoryWhereUniqueInput
    /**
     * In case the KpiCategory found by the `where` argument doesn't exist, create a new KpiCategory with this data.
     */
    create: XOR<KpiCategoryCreateInput, KpiCategoryUncheckedCreateInput>
    /**
     * In case the KpiCategory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<KpiCategoryUpdateInput, KpiCategoryUncheckedUpdateInput>
  }

  /**
   * KpiCategory delete
   */
  export type KpiCategoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiCategory
     */
    select?: KpiCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiCategory
     */
    omit?: KpiCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiCategoryInclude<ExtArgs> | null
    /**
     * Filter which KpiCategory to delete.
     */
    where: KpiCategoryWhereUniqueInput
  }

  /**
   * KpiCategory deleteMany
   */
  export type KpiCategoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which KpiCategories to delete
     */
    where?: KpiCategoryWhereInput
    /**
     * Limit how many KpiCategories to delete.
     */
    limit?: number
  }

  /**
   * KpiCategory.kpis
   */
  export type KpiCategory$kpisArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kpi
     */
    select?: KpiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kpi
     */
    omit?: KpiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiInclude<ExtArgs> | null
    where?: KpiWhereInput
    orderBy?: KpiOrderByWithRelationInput | KpiOrderByWithRelationInput[]
    cursor?: KpiWhereUniqueInput
    take?: number
    skip?: number
    distinct?: KpiScalarFieldEnum | KpiScalarFieldEnum[]
  }

  /**
   * KpiCategory without action
   */
  export type KpiCategoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiCategory
     */
    select?: KpiCategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiCategory
     */
    omit?: KpiCategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiCategoryInclude<ExtArgs> | null
  }


  /**
   * Model Kpi
   */

  export type AggregateKpi = {
    _count: KpiCountAggregateOutputType | null
    _avg: KpiAvgAggregateOutputType | null
    _sum: KpiSumAggregateOutputType | null
    _min: KpiMinAggregateOutputType | null
    _max: KpiMaxAggregateOutputType | null
  }

  export type KpiAvgAggregateOutputType = {
    id: number | null
    minValue: number | null
    maxValue: number | null
    categoryId: number | null
    departmentId: number | null
    sortOrder: number | null
  }

  export type KpiSumAggregateOutputType = {
    id: number | null
    minValue: number | null
    maxValue: number | null
    categoryId: number | null
    departmentId: number | null
    sortOrder: number | null
  }

  export type KpiMinAggregateOutputType = {
    id: number | null
    code: string | null
    name: string | null
    nameEn: string | null
    description: string | null
    formula: string | null
    unit: string | null
    dataType: string | null
    frequency: string | null
    targetDirection: string | null
    minValue: number | null
    maxValue: number | null
    categoryId: number | null
    departmentId: number | null
    isActive: boolean | null
    sortOrder: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type KpiMaxAggregateOutputType = {
    id: number | null
    code: string | null
    name: string | null
    nameEn: string | null
    description: string | null
    formula: string | null
    unit: string | null
    dataType: string | null
    frequency: string | null
    targetDirection: string | null
    minValue: number | null
    maxValue: number | null
    categoryId: number | null
    departmentId: number | null
    isActive: boolean | null
    sortOrder: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type KpiCountAggregateOutputType = {
    id: number
    code: number
    name: number
    nameEn: number
    description: number
    formula: number
    unit: number
    dataType: number
    frequency: number
    targetDirection: number
    minValue: number
    maxValue: number
    categoryId: number
    departmentId: number
    isActive: number
    sortOrder: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type KpiAvgAggregateInputType = {
    id?: true
    minValue?: true
    maxValue?: true
    categoryId?: true
    departmentId?: true
    sortOrder?: true
  }

  export type KpiSumAggregateInputType = {
    id?: true
    minValue?: true
    maxValue?: true
    categoryId?: true
    departmentId?: true
    sortOrder?: true
  }

  export type KpiMinAggregateInputType = {
    id?: true
    code?: true
    name?: true
    nameEn?: true
    description?: true
    formula?: true
    unit?: true
    dataType?: true
    frequency?: true
    targetDirection?: true
    minValue?: true
    maxValue?: true
    categoryId?: true
    departmentId?: true
    isActive?: true
    sortOrder?: true
    createdAt?: true
    updatedAt?: true
  }

  export type KpiMaxAggregateInputType = {
    id?: true
    code?: true
    name?: true
    nameEn?: true
    description?: true
    formula?: true
    unit?: true
    dataType?: true
    frequency?: true
    targetDirection?: true
    minValue?: true
    maxValue?: true
    categoryId?: true
    departmentId?: true
    isActive?: true
    sortOrder?: true
    createdAt?: true
    updatedAt?: true
  }

  export type KpiCountAggregateInputType = {
    id?: true
    code?: true
    name?: true
    nameEn?: true
    description?: true
    formula?: true
    unit?: true
    dataType?: true
    frequency?: true
    targetDirection?: true
    minValue?: true
    maxValue?: true
    categoryId?: true
    departmentId?: true
    isActive?: true
    sortOrder?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type KpiAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Kpi to aggregate.
     */
    where?: KpiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Kpis to fetch.
     */
    orderBy?: KpiOrderByWithRelationInput | KpiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: KpiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Kpis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Kpis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Kpis
    **/
    _count?: true | KpiCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: KpiAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: KpiSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: KpiMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: KpiMaxAggregateInputType
  }

  export type GetKpiAggregateType<T extends KpiAggregateArgs> = {
        [P in keyof T & keyof AggregateKpi]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateKpi[P]>
      : GetScalarType<T[P], AggregateKpi[P]>
  }




  export type KpiGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KpiWhereInput
    orderBy?: KpiOrderByWithAggregationInput | KpiOrderByWithAggregationInput[]
    by: KpiScalarFieldEnum[] | KpiScalarFieldEnum
    having?: KpiScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: KpiCountAggregateInputType | true
    _avg?: KpiAvgAggregateInputType
    _sum?: KpiSumAggregateInputType
    _min?: KpiMinAggregateInputType
    _max?: KpiMaxAggregateInputType
  }

  export type KpiGroupByOutputType = {
    id: number
    code: string
    name: string
    nameEn: string | null
    description: string | null
    formula: string | null
    unit: string | null
    dataType: string
    frequency: string
    targetDirection: string
    minValue: number | null
    maxValue: number | null
    categoryId: number
    departmentId: number | null
    isActive: boolean
    sortOrder: number
    createdAt: Date
    updatedAt: Date
    _count: KpiCountAggregateOutputType | null
    _avg: KpiAvgAggregateOutputType | null
    _sum: KpiSumAggregateOutputType | null
    _min: KpiMinAggregateOutputType | null
    _max: KpiMaxAggregateOutputType | null
  }

  type GetKpiGroupByPayload<T extends KpiGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<KpiGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof KpiGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], KpiGroupByOutputType[P]>
            : GetScalarType<T[P], KpiGroupByOutputType[P]>
        }
      >
    >


  export type KpiSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    nameEn?: boolean
    description?: boolean
    formula?: boolean
    unit?: boolean
    dataType?: boolean
    frequency?: boolean
    targetDirection?: boolean
    minValue?: boolean
    maxValue?: boolean
    categoryId?: boolean
    departmentId?: boolean
    isActive?: boolean
    sortOrder?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    category?: boolean | KpiCategoryDefaultArgs<ExtArgs>
    department?: boolean | Kpi$departmentArgs<ExtArgs>
    targets?: boolean | Kpi$targetsArgs<ExtArgs>
    results?: boolean | Kpi$resultsArgs<ExtArgs>
    _count?: boolean | KpiCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["kpi"]>

  export type KpiSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    nameEn?: boolean
    description?: boolean
    formula?: boolean
    unit?: boolean
    dataType?: boolean
    frequency?: boolean
    targetDirection?: boolean
    minValue?: boolean
    maxValue?: boolean
    categoryId?: boolean
    departmentId?: boolean
    isActive?: boolean
    sortOrder?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    category?: boolean | KpiCategoryDefaultArgs<ExtArgs>
    department?: boolean | Kpi$departmentArgs<ExtArgs>
  }, ExtArgs["result"]["kpi"]>

  export type KpiSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    nameEn?: boolean
    description?: boolean
    formula?: boolean
    unit?: boolean
    dataType?: boolean
    frequency?: boolean
    targetDirection?: boolean
    minValue?: boolean
    maxValue?: boolean
    categoryId?: boolean
    departmentId?: boolean
    isActive?: boolean
    sortOrder?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    category?: boolean | KpiCategoryDefaultArgs<ExtArgs>
    department?: boolean | Kpi$departmentArgs<ExtArgs>
  }, ExtArgs["result"]["kpi"]>

  export type KpiSelectScalar = {
    id?: boolean
    code?: boolean
    name?: boolean
    nameEn?: boolean
    description?: boolean
    formula?: boolean
    unit?: boolean
    dataType?: boolean
    frequency?: boolean
    targetDirection?: boolean
    minValue?: boolean
    maxValue?: boolean
    categoryId?: boolean
    departmentId?: boolean
    isActive?: boolean
    sortOrder?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type KpiOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "name" | "nameEn" | "description" | "formula" | "unit" | "dataType" | "frequency" | "targetDirection" | "minValue" | "maxValue" | "categoryId" | "departmentId" | "isActive" | "sortOrder" | "createdAt" | "updatedAt", ExtArgs["result"]["kpi"]>
  export type KpiInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | KpiCategoryDefaultArgs<ExtArgs>
    department?: boolean | Kpi$departmentArgs<ExtArgs>
    targets?: boolean | Kpi$targetsArgs<ExtArgs>
    results?: boolean | Kpi$resultsArgs<ExtArgs>
    _count?: boolean | KpiCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type KpiIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | KpiCategoryDefaultArgs<ExtArgs>
    department?: boolean | Kpi$departmentArgs<ExtArgs>
  }
  export type KpiIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | KpiCategoryDefaultArgs<ExtArgs>
    department?: boolean | Kpi$departmentArgs<ExtArgs>
  }

  export type $KpiPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Kpi"
    objects: {
      category: Prisma.$KpiCategoryPayload<ExtArgs>
      department: Prisma.$DepartmentPayload<ExtArgs> | null
      targets: Prisma.$KpiTargetPayload<ExtArgs>[]
      results: Prisma.$KpiResultPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      code: string
      name: string
      nameEn: string | null
      description: string | null
      formula: string | null
      unit: string | null
      dataType: string
      frequency: string
      targetDirection: string
      minValue: number | null
      maxValue: number | null
      categoryId: number
      departmentId: number | null
      isActive: boolean
      sortOrder: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["kpi"]>
    composites: {}
  }

  type KpiGetPayload<S extends boolean | null | undefined | KpiDefaultArgs> = $Result.GetResult<Prisma.$KpiPayload, S>

  type KpiCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<KpiFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: KpiCountAggregateInputType | true
    }

  export interface KpiDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Kpi'], meta: { name: 'Kpi' } }
    /**
     * Find zero or one Kpi that matches the filter.
     * @param {KpiFindUniqueArgs} args - Arguments to find a Kpi
     * @example
     * // Get one Kpi
     * const kpi = await prisma.kpi.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends KpiFindUniqueArgs>(args: SelectSubset<T, KpiFindUniqueArgs<ExtArgs>>): Prisma__KpiClient<$Result.GetResult<Prisma.$KpiPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Kpi that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {KpiFindUniqueOrThrowArgs} args - Arguments to find a Kpi
     * @example
     * // Get one Kpi
     * const kpi = await prisma.kpi.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends KpiFindUniqueOrThrowArgs>(args: SelectSubset<T, KpiFindUniqueOrThrowArgs<ExtArgs>>): Prisma__KpiClient<$Result.GetResult<Prisma.$KpiPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Kpi that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiFindFirstArgs} args - Arguments to find a Kpi
     * @example
     * // Get one Kpi
     * const kpi = await prisma.kpi.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends KpiFindFirstArgs>(args?: SelectSubset<T, KpiFindFirstArgs<ExtArgs>>): Prisma__KpiClient<$Result.GetResult<Prisma.$KpiPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Kpi that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiFindFirstOrThrowArgs} args - Arguments to find a Kpi
     * @example
     * // Get one Kpi
     * const kpi = await prisma.kpi.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends KpiFindFirstOrThrowArgs>(args?: SelectSubset<T, KpiFindFirstOrThrowArgs<ExtArgs>>): Prisma__KpiClient<$Result.GetResult<Prisma.$KpiPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Kpis that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Kpis
     * const kpis = await prisma.kpi.findMany()
     * 
     * // Get first 10 Kpis
     * const kpis = await prisma.kpi.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const kpiWithIdOnly = await prisma.kpi.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends KpiFindManyArgs>(args?: SelectSubset<T, KpiFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Kpi.
     * @param {KpiCreateArgs} args - Arguments to create a Kpi.
     * @example
     * // Create one Kpi
     * const Kpi = await prisma.kpi.create({
     *   data: {
     *     // ... data to create a Kpi
     *   }
     * })
     * 
     */
    create<T extends KpiCreateArgs>(args: SelectSubset<T, KpiCreateArgs<ExtArgs>>): Prisma__KpiClient<$Result.GetResult<Prisma.$KpiPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Kpis.
     * @param {KpiCreateManyArgs} args - Arguments to create many Kpis.
     * @example
     * // Create many Kpis
     * const kpi = await prisma.kpi.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends KpiCreateManyArgs>(args?: SelectSubset<T, KpiCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Kpis and returns the data saved in the database.
     * @param {KpiCreateManyAndReturnArgs} args - Arguments to create many Kpis.
     * @example
     * // Create many Kpis
     * const kpi = await prisma.kpi.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Kpis and only return the `id`
     * const kpiWithIdOnly = await prisma.kpi.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends KpiCreateManyAndReturnArgs>(args?: SelectSubset<T, KpiCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Kpi.
     * @param {KpiDeleteArgs} args - Arguments to delete one Kpi.
     * @example
     * // Delete one Kpi
     * const Kpi = await prisma.kpi.delete({
     *   where: {
     *     // ... filter to delete one Kpi
     *   }
     * })
     * 
     */
    delete<T extends KpiDeleteArgs>(args: SelectSubset<T, KpiDeleteArgs<ExtArgs>>): Prisma__KpiClient<$Result.GetResult<Prisma.$KpiPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Kpi.
     * @param {KpiUpdateArgs} args - Arguments to update one Kpi.
     * @example
     * // Update one Kpi
     * const kpi = await prisma.kpi.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends KpiUpdateArgs>(args: SelectSubset<T, KpiUpdateArgs<ExtArgs>>): Prisma__KpiClient<$Result.GetResult<Prisma.$KpiPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Kpis.
     * @param {KpiDeleteManyArgs} args - Arguments to filter Kpis to delete.
     * @example
     * // Delete a few Kpis
     * const { count } = await prisma.kpi.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends KpiDeleteManyArgs>(args?: SelectSubset<T, KpiDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Kpis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Kpis
     * const kpi = await prisma.kpi.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends KpiUpdateManyArgs>(args: SelectSubset<T, KpiUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Kpis and returns the data updated in the database.
     * @param {KpiUpdateManyAndReturnArgs} args - Arguments to update many Kpis.
     * @example
     * // Update many Kpis
     * const kpi = await prisma.kpi.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Kpis and only return the `id`
     * const kpiWithIdOnly = await prisma.kpi.updateManyAndReturn({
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
    updateManyAndReturn<T extends KpiUpdateManyAndReturnArgs>(args: SelectSubset<T, KpiUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Kpi.
     * @param {KpiUpsertArgs} args - Arguments to update or create a Kpi.
     * @example
     * // Update or create a Kpi
     * const kpi = await prisma.kpi.upsert({
     *   create: {
     *     // ... data to create a Kpi
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Kpi we want to update
     *   }
     * })
     */
    upsert<T extends KpiUpsertArgs>(args: SelectSubset<T, KpiUpsertArgs<ExtArgs>>): Prisma__KpiClient<$Result.GetResult<Prisma.$KpiPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Kpis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiCountArgs} args - Arguments to filter Kpis to count.
     * @example
     * // Count the number of Kpis
     * const count = await prisma.kpi.count({
     *   where: {
     *     // ... the filter for the Kpis we want to count
     *   }
     * })
    **/
    count<T extends KpiCountArgs>(
      args?: Subset<T, KpiCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], KpiCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Kpi.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends KpiAggregateArgs>(args: Subset<T, KpiAggregateArgs>): Prisma.PrismaPromise<GetKpiAggregateType<T>>

    /**
     * Group by Kpi.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiGroupByArgs} args - Group by arguments.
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
      T extends KpiGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: KpiGroupByArgs['orderBy'] }
        : { orderBy?: KpiGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, KpiGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetKpiGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Kpi model
   */
  readonly fields: KpiFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Kpi.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__KpiClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    category<T extends KpiCategoryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, KpiCategoryDefaultArgs<ExtArgs>>): Prisma__KpiCategoryClient<$Result.GetResult<Prisma.$KpiCategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    department<T extends Kpi$departmentArgs<ExtArgs> = {}>(args?: Subset<T, Kpi$departmentArgs<ExtArgs>>): Prisma__DepartmentClient<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    targets<T extends Kpi$targetsArgs<ExtArgs> = {}>(args?: Subset<T, Kpi$targetsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiTargetPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    results<T extends Kpi$resultsArgs<ExtArgs> = {}>(args?: Subset<T, Kpi$resultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Kpi model
   */
  interface KpiFieldRefs {
    readonly id: FieldRef<"Kpi", 'Int'>
    readonly code: FieldRef<"Kpi", 'String'>
    readonly name: FieldRef<"Kpi", 'String'>
    readonly nameEn: FieldRef<"Kpi", 'String'>
    readonly description: FieldRef<"Kpi", 'String'>
    readonly formula: FieldRef<"Kpi", 'String'>
    readonly unit: FieldRef<"Kpi", 'String'>
    readonly dataType: FieldRef<"Kpi", 'String'>
    readonly frequency: FieldRef<"Kpi", 'String'>
    readonly targetDirection: FieldRef<"Kpi", 'String'>
    readonly minValue: FieldRef<"Kpi", 'Float'>
    readonly maxValue: FieldRef<"Kpi", 'Float'>
    readonly categoryId: FieldRef<"Kpi", 'Int'>
    readonly departmentId: FieldRef<"Kpi", 'Int'>
    readonly isActive: FieldRef<"Kpi", 'Boolean'>
    readonly sortOrder: FieldRef<"Kpi", 'Int'>
    readonly createdAt: FieldRef<"Kpi", 'DateTime'>
    readonly updatedAt: FieldRef<"Kpi", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Kpi findUnique
   */
  export type KpiFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kpi
     */
    select?: KpiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kpi
     */
    omit?: KpiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiInclude<ExtArgs> | null
    /**
     * Filter, which Kpi to fetch.
     */
    where: KpiWhereUniqueInput
  }

  /**
   * Kpi findUniqueOrThrow
   */
  export type KpiFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kpi
     */
    select?: KpiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kpi
     */
    omit?: KpiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiInclude<ExtArgs> | null
    /**
     * Filter, which Kpi to fetch.
     */
    where: KpiWhereUniqueInput
  }

  /**
   * Kpi findFirst
   */
  export type KpiFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kpi
     */
    select?: KpiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kpi
     */
    omit?: KpiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiInclude<ExtArgs> | null
    /**
     * Filter, which Kpi to fetch.
     */
    where?: KpiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Kpis to fetch.
     */
    orderBy?: KpiOrderByWithRelationInput | KpiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Kpis.
     */
    cursor?: KpiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Kpis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Kpis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Kpis.
     */
    distinct?: KpiScalarFieldEnum | KpiScalarFieldEnum[]
  }

  /**
   * Kpi findFirstOrThrow
   */
  export type KpiFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kpi
     */
    select?: KpiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kpi
     */
    omit?: KpiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiInclude<ExtArgs> | null
    /**
     * Filter, which Kpi to fetch.
     */
    where?: KpiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Kpis to fetch.
     */
    orderBy?: KpiOrderByWithRelationInput | KpiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Kpis.
     */
    cursor?: KpiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Kpis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Kpis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Kpis.
     */
    distinct?: KpiScalarFieldEnum | KpiScalarFieldEnum[]
  }

  /**
   * Kpi findMany
   */
  export type KpiFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kpi
     */
    select?: KpiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kpi
     */
    omit?: KpiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiInclude<ExtArgs> | null
    /**
     * Filter, which Kpis to fetch.
     */
    where?: KpiWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Kpis to fetch.
     */
    orderBy?: KpiOrderByWithRelationInput | KpiOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Kpis.
     */
    cursor?: KpiWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Kpis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Kpis.
     */
    skip?: number
    distinct?: KpiScalarFieldEnum | KpiScalarFieldEnum[]
  }

  /**
   * Kpi create
   */
  export type KpiCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kpi
     */
    select?: KpiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kpi
     */
    omit?: KpiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiInclude<ExtArgs> | null
    /**
     * The data needed to create a Kpi.
     */
    data: XOR<KpiCreateInput, KpiUncheckedCreateInput>
  }

  /**
   * Kpi createMany
   */
  export type KpiCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Kpis.
     */
    data: KpiCreateManyInput | KpiCreateManyInput[]
  }

  /**
   * Kpi createManyAndReturn
   */
  export type KpiCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kpi
     */
    select?: KpiSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Kpi
     */
    omit?: KpiOmit<ExtArgs> | null
    /**
     * The data used to create many Kpis.
     */
    data: KpiCreateManyInput | KpiCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Kpi update
   */
  export type KpiUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kpi
     */
    select?: KpiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kpi
     */
    omit?: KpiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiInclude<ExtArgs> | null
    /**
     * The data needed to update a Kpi.
     */
    data: XOR<KpiUpdateInput, KpiUncheckedUpdateInput>
    /**
     * Choose, which Kpi to update.
     */
    where: KpiWhereUniqueInput
  }

  /**
   * Kpi updateMany
   */
  export type KpiUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Kpis.
     */
    data: XOR<KpiUpdateManyMutationInput, KpiUncheckedUpdateManyInput>
    /**
     * Filter which Kpis to update
     */
    where?: KpiWhereInput
    /**
     * Limit how many Kpis to update.
     */
    limit?: number
  }

  /**
   * Kpi updateManyAndReturn
   */
  export type KpiUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kpi
     */
    select?: KpiSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Kpi
     */
    omit?: KpiOmit<ExtArgs> | null
    /**
     * The data used to update Kpis.
     */
    data: XOR<KpiUpdateManyMutationInput, KpiUncheckedUpdateManyInput>
    /**
     * Filter which Kpis to update
     */
    where?: KpiWhereInput
    /**
     * Limit how many Kpis to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Kpi upsert
   */
  export type KpiUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kpi
     */
    select?: KpiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kpi
     */
    omit?: KpiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiInclude<ExtArgs> | null
    /**
     * The filter to search for the Kpi to update in case it exists.
     */
    where: KpiWhereUniqueInput
    /**
     * In case the Kpi found by the `where` argument doesn't exist, create a new Kpi with this data.
     */
    create: XOR<KpiCreateInput, KpiUncheckedCreateInput>
    /**
     * In case the Kpi was found with the provided `where` argument, update it with this data.
     */
    update: XOR<KpiUpdateInput, KpiUncheckedUpdateInput>
  }

  /**
   * Kpi delete
   */
  export type KpiDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kpi
     */
    select?: KpiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kpi
     */
    omit?: KpiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiInclude<ExtArgs> | null
    /**
     * Filter which Kpi to delete.
     */
    where: KpiWhereUniqueInput
  }

  /**
   * Kpi deleteMany
   */
  export type KpiDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Kpis to delete
     */
    where?: KpiWhereInput
    /**
     * Limit how many Kpis to delete.
     */
    limit?: number
  }

  /**
   * Kpi.department
   */
  export type Kpi$departmentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentInclude<ExtArgs> | null
    where?: DepartmentWhereInput
  }

  /**
   * Kpi.targets
   */
  export type Kpi$targetsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiTarget
     */
    select?: KpiTargetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiTarget
     */
    omit?: KpiTargetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiTargetInclude<ExtArgs> | null
    where?: KpiTargetWhereInput
    orderBy?: KpiTargetOrderByWithRelationInput | KpiTargetOrderByWithRelationInput[]
    cursor?: KpiTargetWhereUniqueInput
    take?: number
    skip?: number
    distinct?: KpiTargetScalarFieldEnum | KpiTargetScalarFieldEnum[]
  }

  /**
   * Kpi.results
   */
  export type Kpi$resultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiResult
     */
    select?: KpiResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiResult
     */
    omit?: KpiResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiResultInclude<ExtArgs> | null
    where?: KpiResultWhereInput
    orderBy?: KpiResultOrderByWithRelationInput | KpiResultOrderByWithRelationInput[]
    cursor?: KpiResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: KpiResultScalarFieldEnum | KpiResultScalarFieldEnum[]
  }

  /**
   * Kpi without action
   */
  export type KpiDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Kpi
     */
    select?: KpiSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Kpi
     */
    omit?: KpiOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiInclude<ExtArgs> | null
  }


  /**
   * Model KpiTarget
   */

  export type AggregateKpiTarget = {
    _count: KpiTargetCountAggregateOutputType | null
    _avg: KpiTargetAvgAggregateOutputType | null
    _sum: KpiTargetSumAggregateOutputType | null
    _min: KpiTargetMinAggregateOutputType | null
    _max: KpiTargetMaxAggregateOutputType | null
  }

  export type KpiTargetAvgAggregateOutputType = {
    id: number | null
    kpiId: number | null
    fiscalYear: number | null
    targetValue: number | null
    minValue: number | null
    maxValue: number | null
    greenValue: number | null
    yellowValue: number | null
    redValue: number | null
  }

  export type KpiTargetSumAggregateOutputType = {
    id: number | null
    kpiId: number | null
    fiscalYear: number | null
    targetValue: number | null
    minValue: number | null
    maxValue: number | null
    greenValue: number | null
    yellowValue: number | null
    redValue: number | null
  }

  export type KpiTargetMinAggregateOutputType = {
    id: number | null
    kpiId: number | null
    fiscalYear: number | null
    targetValue: number | null
    minValue: number | null
    maxValue: number | null
    greenValue: number | null
    yellowValue: number | null
    redValue: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type KpiTargetMaxAggregateOutputType = {
    id: number | null
    kpiId: number | null
    fiscalYear: number | null
    targetValue: number | null
    minValue: number | null
    maxValue: number | null
    greenValue: number | null
    yellowValue: number | null
    redValue: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type KpiTargetCountAggregateOutputType = {
    id: number
    kpiId: number
    fiscalYear: number
    targetValue: number
    minValue: number
    maxValue: number
    greenValue: number
    yellowValue: number
    redValue: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type KpiTargetAvgAggregateInputType = {
    id?: true
    kpiId?: true
    fiscalYear?: true
    targetValue?: true
    minValue?: true
    maxValue?: true
    greenValue?: true
    yellowValue?: true
    redValue?: true
  }

  export type KpiTargetSumAggregateInputType = {
    id?: true
    kpiId?: true
    fiscalYear?: true
    targetValue?: true
    minValue?: true
    maxValue?: true
    greenValue?: true
    yellowValue?: true
    redValue?: true
  }

  export type KpiTargetMinAggregateInputType = {
    id?: true
    kpiId?: true
    fiscalYear?: true
    targetValue?: true
    minValue?: true
    maxValue?: true
    greenValue?: true
    yellowValue?: true
    redValue?: true
    createdAt?: true
    updatedAt?: true
  }

  export type KpiTargetMaxAggregateInputType = {
    id?: true
    kpiId?: true
    fiscalYear?: true
    targetValue?: true
    minValue?: true
    maxValue?: true
    greenValue?: true
    yellowValue?: true
    redValue?: true
    createdAt?: true
    updatedAt?: true
  }

  export type KpiTargetCountAggregateInputType = {
    id?: true
    kpiId?: true
    fiscalYear?: true
    targetValue?: true
    minValue?: true
    maxValue?: true
    greenValue?: true
    yellowValue?: true
    redValue?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type KpiTargetAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which KpiTarget to aggregate.
     */
    where?: KpiTargetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KpiTargets to fetch.
     */
    orderBy?: KpiTargetOrderByWithRelationInput | KpiTargetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: KpiTargetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KpiTargets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KpiTargets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned KpiTargets
    **/
    _count?: true | KpiTargetCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: KpiTargetAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: KpiTargetSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: KpiTargetMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: KpiTargetMaxAggregateInputType
  }

  export type GetKpiTargetAggregateType<T extends KpiTargetAggregateArgs> = {
        [P in keyof T & keyof AggregateKpiTarget]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateKpiTarget[P]>
      : GetScalarType<T[P], AggregateKpiTarget[P]>
  }




  export type KpiTargetGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KpiTargetWhereInput
    orderBy?: KpiTargetOrderByWithAggregationInput | KpiTargetOrderByWithAggregationInput[]
    by: KpiTargetScalarFieldEnum[] | KpiTargetScalarFieldEnum
    having?: KpiTargetScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: KpiTargetCountAggregateInputType | true
    _avg?: KpiTargetAvgAggregateInputType
    _sum?: KpiTargetSumAggregateInputType
    _min?: KpiTargetMinAggregateInputType
    _max?: KpiTargetMaxAggregateInputType
  }

  export type KpiTargetGroupByOutputType = {
    id: number
    kpiId: number
    fiscalYear: number
    targetValue: number
    minValue: number | null
    maxValue: number | null
    greenValue: number | null
    yellowValue: number | null
    redValue: number | null
    createdAt: Date
    updatedAt: Date
    _count: KpiTargetCountAggregateOutputType | null
    _avg: KpiTargetAvgAggregateOutputType | null
    _sum: KpiTargetSumAggregateOutputType | null
    _min: KpiTargetMinAggregateOutputType | null
    _max: KpiTargetMaxAggregateOutputType | null
  }

  type GetKpiTargetGroupByPayload<T extends KpiTargetGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<KpiTargetGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof KpiTargetGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], KpiTargetGroupByOutputType[P]>
            : GetScalarType<T[P], KpiTargetGroupByOutputType[P]>
        }
      >
    >


  export type KpiTargetSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kpiId?: boolean
    fiscalYear?: boolean
    targetValue?: boolean
    minValue?: boolean
    maxValue?: boolean
    greenValue?: boolean
    yellowValue?: boolean
    redValue?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    kpi?: boolean | KpiDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["kpiTarget"]>

  export type KpiTargetSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kpiId?: boolean
    fiscalYear?: boolean
    targetValue?: boolean
    minValue?: boolean
    maxValue?: boolean
    greenValue?: boolean
    yellowValue?: boolean
    redValue?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    kpi?: boolean | KpiDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["kpiTarget"]>

  export type KpiTargetSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kpiId?: boolean
    fiscalYear?: boolean
    targetValue?: boolean
    minValue?: boolean
    maxValue?: boolean
    greenValue?: boolean
    yellowValue?: boolean
    redValue?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    kpi?: boolean | KpiDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["kpiTarget"]>

  export type KpiTargetSelectScalar = {
    id?: boolean
    kpiId?: boolean
    fiscalYear?: boolean
    targetValue?: boolean
    minValue?: boolean
    maxValue?: boolean
    greenValue?: boolean
    yellowValue?: boolean
    redValue?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type KpiTargetOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "kpiId" | "fiscalYear" | "targetValue" | "minValue" | "maxValue" | "greenValue" | "yellowValue" | "redValue" | "createdAt" | "updatedAt", ExtArgs["result"]["kpiTarget"]>
  export type KpiTargetInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    kpi?: boolean | KpiDefaultArgs<ExtArgs>
  }
  export type KpiTargetIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    kpi?: boolean | KpiDefaultArgs<ExtArgs>
  }
  export type KpiTargetIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    kpi?: boolean | KpiDefaultArgs<ExtArgs>
  }

  export type $KpiTargetPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "KpiTarget"
    objects: {
      kpi: Prisma.$KpiPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      kpiId: number
      fiscalYear: number
      targetValue: number
      minValue: number | null
      maxValue: number | null
      greenValue: number | null
      yellowValue: number | null
      redValue: number | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["kpiTarget"]>
    composites: {}
  }

  type KpiTargetGetPayload<S extends boolean | null | undefined | KpiTargetDefaultArgs> = $Result.GetResult<Prisma.$KpiTargetPayload, S>

  type KpiTargetCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<KpiTargetFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: KpiTargetCountAggregateInputType | true
    }

  export interface KpiTargetDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['KpiTarget'], meta: { name: 'KpiTarget' } }
    /**
     * Find zero or one KpiTarget that matches the filter.
     * @param {KpiTargetFindUniqueArgs} args - Arguments to find a KpiTarget
     * @example
     * // Get one KpiTarget
     * const kpiTarget = await prisma.kpiTarget.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends KpiTargetFindUniqueArgs>(args: SelectSubset<T, KpiTargetFindUniqueArgs<ExtArgs>>): Prisma__KpiTargetClient<$Result.GetResult<Prisma.$KpiTargetPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one KpiTarget that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {KpiTargetFindUniqueOrThrowArgs} args - Arguments to find a KpiTarget
     * @example
     * // Get one KpiTarget
     * const kpiTarget = await prisma.kpiTarget.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends KpiTargetFindUniqueOrThrowArgs>(args: SelectSubset<T, KpiTargetFindUniqueOrThrowArgs<ExtArgs>>): Prisma__KpiTargetClient<$Result.GetResult<Prisma.$KpiTargetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first KpiTarget that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiTargetFindFirstArgs} args - Arguments to find a KpiTarget
     * @example
     * // Get one KpiTarget
     * const kpiTarget = await prisma.kpiTarget.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends KpiTargetFindFirstArgs>(args?: SelectSubset<T, KpiTargetFindFirstArgs<ExtArgs>>): Prisma__KpiTargetClient<$Result.GetResult<Prisma.$KpiTargetPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first KpiTarget that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiTargetFindFirstOrThrowArgs} args - Arguments to find a KpiTarget
     * @example
     * // Get one KpiTarget
     * const kpiTarget = await prisma.kpiTarget.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends KpiTargetFindFirstOrThrowArgs>(args?: SelectSubset<T, KpiTargetFindFirstOrThrowArgs<ExtArgs>>): Prisma__KpiTargetClient<$Result.GetResult<Prisma.$KpiTargetPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more KpiTargets that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiTargetFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all KpiTargets
     * const kpiTargets = await prisma.kpiTarget.findMany()
     * 
     * // Get first 10 KpiTargets
     * const kpiTargets = await prisma.kpiTarget.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const kpiTargetWithIdOnly = await prisma.kpiTarget.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends KpiTargetFindManyArgs>(args?: SelectSubset<T, KpiTargetFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiTargetPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a KpiTarget.
     * @param {KpiTargetCreateArgs} args - Arguments to create a KpiTarget.
     * @example
     * // Create one KpiTarget
     * const KpiTarget = await prisma.kpiTarget.create({
     *   data: {
     *     // ... data to create a KpiTarget
     *   }
     * })
     * 
     */
    create<T extends KpiTargetCreateArgs>(args: SelectSubset<T, KpiTargetCreateArgs<ExtArgs>>): Prisma__KpiTargetClient<$Result.GetResult<Prisma.$KpiTargetPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many KpiTargets.
     * @param {KpiTargetCreateManyArgs} args - Arguments to create many KpiTargets.
     * @example
     * // Create many KpiTargets
     * const kpiTarget = await prisma.kpiTarget.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends KpiTargetCreateManyArgs>(args?: SelectSubset<T, KpiTargetCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many KpiTargets and returns the data saved in the database.
     * @param {KpiTargetCreateManyAndReturnArgs} args - Arguments to create many KpiTargets.
     * @example
     * // Create many KpiTargets
     * const kpiTarget = await prisma.kpiTarget.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many KpiTargets and only return the `id`
     * const kpiTargetWithIdOnly = await prisma.kpiTarget.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends KpiTargetCreateManyAndReturnArgs>(args?: SelectSubset<T, KpiTargetCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiTargetPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a KpiTarget.
     * @param {KpiTargetDeleteArgs} args - Arguments to delete one KpiTarget.
     * @example
     * // Delete one KpiTarget
     * const KpiTarget = await prisma.kpiTarget.delete({
     *   where: {
     *     // ... filter to delete one KpiTarget
     *   }
     * })
     * 
     */
    delete<T extends KpiTargetDeleteArgs>(args: SelectSubset<T, KpiTargetDeleteArgs<ExtArgs>>): Prisma__KpiTargetClient<$Result.GetResult<Prisma.$KpiTargetPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one KpiTarget.
     * @param {KpiTargetUpdateArgs} args - Arguments to update one KpiTarget.
     * @example
     * // Update one KpiTarget
     * const kpiTarget = await prisma.kpiTarget.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends KpiTargetUpdateArgs>(args: SelectSubset<T, KpiTargetUpdateArgs<ExtArgs>>): Prisma__KpiTargetClient<$Result.GetResult<Prisma.$KpiTargetPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more KpiTargets.
     * @param {KpiTargetDeleteManyArgs} args - Arguments to filter KpiTargets to delete.
     * @example
     * // Delete a few KpiTargets
     * const { count } = await prisma.kpiTarget.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends KpiTargetDeleteManyArgs>(args?: SelectSubset<T, KpiTargetDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more KpiTargets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiTargetUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many KpiTargets
     * const kpiTarget = await prisma.kpiTarget.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends KpiTargetUpdateManyArgs>(args: SelectSubset<T, KpiTargetUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more KpiTargets and returns the data updated in the database.
     * @param {KpiTargetUpdateManyAndReturnArgs} args - Arguments to update many KpiTargets.
     * @example
     * // Update many KpiTargets
     * const kpiTarget = await prisma.kpiTarget.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more KpiTargets and only return the `id`
     * const kpiTargetWithIdOnly = await prisma.kpiTarget.updateManyAndReturn({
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
    updateManyAndReturn<T extends KpiTargetUpdateManyAndReturnArgs>(args: SelectSubset<T, KpiTargetUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiTargetPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one KpiTarget.
     * @param {KpiTargetUpsertArgs} args - Arguments to update or create a KpiTarget.
     * @example
     * // Update or create a KpiTarget
     * const kpiTarget = await prisma.kpiTarget.upsert({
     *   create: {
     *     // ... data to create a KpiTarget
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the KpiTarget we want to update
     *   }
     * })
     */
    upsert<T extends KpiTargetUpsertArgs>(args: SelectSubset<T, KpiTargetUpsertArgs<ExtArgs>>): Prisma__KpiTargetClient<$Result.GetResult<Prisma.$KpiTargetPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of KpiTargets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiTargetCountArgs} args - Arguments to filter KpiTargets to count.
     * @example
     * // Count the number of KpiTargets
     * const count = await prisma.kpiTarget.count({
     *   where: {
     *     // ... the filter for the KpiTargets we want to count
     *   }
     * })
    **/
    count<T extends KpiTargetCountArgs>(
      args?: Subset<T, KpiTargetCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], KpiTargetCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a KpiTarget.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiTargetAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends KpiTargetAggregateArgs>(args: Subset<T, KpiTargetAggregateArgs>): Prisma.PrismaPromise<GetKpiTargetAggregateType<T>>

    /**
     * Group by KpiTarget.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiTargetGroupByArgs} args - Group by arguments.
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
      T extends KpiTargetGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: KpiTargetGroupByArgs['orderBy'] }
        : { orderBy?: KpiTargetGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, KpiTargetGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetKpiTargetGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the KpiTarget model
   */
  readonly fields: KpiTargetFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for KpiTarget.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__KpiTargetClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    kpi<T extends KpiDefaultArgs<ExtArgs> = {}>(args?: Subset<T, KpiDefaultArgs<ExtArgs>>): Prisma__KpiClient<$Result.GetResult<Prisma.$KpiPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the KpiTarget model
   */
  interface KpiTargetFieldRefs {
    readonly id: FieldRef<"KpiTarget", 'Int'>
    readonly kpiId: FieldRef<"KpiTarget", 'Int'>
    readonly fiscalYear: FieldRef<"KpiTarget", 'Int'>
    readonly targetValue: FieldRef<"KpiTarget", 'Float'>
    readonly minValue: FieldRef<"KpiTarget", 'Float'>
    readonly maxValue: FieldRef<"KpiTarget", 'Float'>
    readonly greenValue: FieldRef<"KpiTarget", 'Float'>
    readonly yellowValue: FieldRef<"KpiTarget", 'Float'>
    readonly redValue: FieldRef<"KpiTarget", 'Float'>
    readonly createdAt: FieldRef<"KpiTarget", 'DateTime'>
    readonly updatedAt: FieldRef<"KpiTarget", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * KpiTarget findUnique
   */
  export type KpiTargetFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiTarget
     */
    select?: KpiTargetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiTarget
     */
    omit?: KpiTargetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiTargetInclude<ExtArgs> | null
    /**
     * Filter, which KpiTarget to fetch.
     */
    where: KpiTargetWhereUniqueInput
  }

  /**
   * KpiTarget findUniqueOrThrow
   */
  export type KpiTargetFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiTarget
     */
    select?: KpiTargetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiTarget
     */
    omit?: KpiTargetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiTargetInclude<ExtArgs> | null
    /**
     * Filter, which KpiTarget to fetch.
     */
    where: KpiTargetWhereUniqueInput
  }

  /**
   * KpiTarget findFirst
   */
  export type KpiTargetFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiTarget
     */
    select?: KpiTargetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiTarget
     */
    omit?: KpiTargetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiTargetInclude<ExtArgs> | null
    /**
     * Filter, which KpiTarget to fetch.
     */
    where?: KpiTargetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KpiTargets to fetch.
     */
    orderBy?: KpiTargetOrderByWithRelationInput | KpiTargetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for KpiTargets.
     */
    cursor?: KpiTargetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KpiTargets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KpiTargets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KpiTargets.
     */
    distinct?: KpiTargetScalarFieldEnum | KpiTargetScalarFieldEnum[]
  }

  /**
   * KpiTarget findFirstOrThrow
   */
  export type KpiTargetFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiTarget
     */
    select?: KpiTargetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiTarget
     */
    omit?: KpiTargetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiTargetInclude<ExtArgs> | null
    /**
     * Filter, which KpiTarget to fetch.
     */
    where?: KpiTargetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KpiTargets to fetch.
     */
    orderBy?: KpiTargetOrderByWithRelationInput | KpiTargetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for KpiTargets.
     */
    cursor?: KpiTargetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KpiTargets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KpiTargets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KpiTargets.
     */
    distinct?: KpiTargetScalarFieldEnum | KpiTargetScalarFieldEnum[]
  }

  /**
   * KpiTarget findMany
   */
  export type KpiTargetFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiTarget
     */
    select?: KpiTargetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiTarget
     */
    omit?: KpiTargetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiTargetInclude<ExtArgs> | null
    /**
     * Filter, which KpiTargets to fetch.
     */
    where?: KpiTargetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KpiTargets to fetch.
     */
    orderBy?: KpiTargetOrderByWithRelationInput | KpiTargetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing KpiTargets.
     */
    cursor?: KpiTargetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KpiTargets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KpiTargets.
     */
    skip?: number
    distinct?: KpiTargetScalarFieldEnum | KpiTargetScalarFieldEnum[]
  }

  /**
   * KpiTarget create
   */
  export type KpiTargetCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiTarget
     */
    select?: KpiTargetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiTarget
     */
    omit?: KpiTargetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiTargetInclude<ExtArgs> | null
    /**
     * The data needed to create a KpiTarget.
     */
    data: XOR<KpiTargetCreateInput, KpiTargetUncheckedCreateInput>
  }

  /**
   * KpiTarget createMany
   */
  export type KpiTargetCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many KpiTargets.
     */
    data: KpiTargetCreateManyInput | KpiTargetCreateManyInput[]
  }

  /**
   * KpiTarget createManyAndReturn
   */
  export type KpiTargetCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiTarget
     */
    select?: KpiTargetSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the KpiTarget
     */
    omit?: KpiTargetOmit<ExtArgs> | null
    /**
     * The data used to create many KpiTargets.
     */
    data: KpiTargetCreateManyInput | KpiTargetCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiTargetIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * KpiTarget update
   */
  export type KpiTargetUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiTarget
     */
    select?: KpiTargetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiTarget
     */
    omit?: KpiTargetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiTargetInclude<ExtArgs> | null
    /**
     * The data needed to update a KpiTarget.
     */
    data: XOR<KpiTargetUpdateInput, KpiTargetUncheckedUpdateInput>
    /**
     * Choose, which KpiTarget to update.
     */
    where: KpiTargetWhereUniqueInput
  }

  /**
   * KpiTarget updateMany
   */
  export type KpiTargetUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update KpiTargets.
     */
    data: XOR<KpiTargetUpdateManyMutationInput, KpiTargetUncheckedUpdateManyInput>
    /**
     * Filter which KpiTargets to update
     */
    where?: KpiTargetWhereInput
    /**
     * Limit how many KpiTargets to update.
     */
    limit?: number
  }

  /**
   * KpiTarget updateManyAndReturn
   */
  export type KpiTargetUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiTarget
     */
    select?: KpiTargetSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the KpiTarget
     */
    omit?: KpiTargetOmit<ExtArgs> | null
    /**
     * The data used to update KpiTargets.
     */
    data: XOR<KpiTargetUpdateManyMutationInput, KpiTargetUncheckedUpdateManyInput>
    /**
     * Filter which KpiTargets to update
     */
    where?: KpiTargetWhereInput
    /**
     * Limit how many KpiTargets to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiTargetIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * KpiTarget upsert
   */
  export type KpiTargetUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiTarget
     */
    select?: KpiTargetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiTarget
     */
    omit?: KpiTargetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiTargetInclude<ExtArgs> | null
    /**
     * The filter to search for the KpiTarget to update in case it exists.
     */
    where: KpiTargetWhereUniqueInput
    /**
     * In case the KpiTarget found by the `where` argument doesn't exist, create a new KpiTarget with this data.
     */
    create: XOR<KpiTargetCreateInput, KpiTargetUncheckedCreateInput>
    /**
     * In case the KpiTarget was found with the provided `where` argument, update it with this data.
     */
    update: XOR<KpiTargetUpdateInput, KpiTargetUncheckedUpdateInput>
  }

  /**
   * KpiTarget delete
   */
  export type KpiTargetDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiTarget
     */
    select?: KpiTargetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiTarget
     */
    omit?: KpiTargetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiTargetInclude<ExtArgs> | null
    /**
     * Filter which KpiTarget to delete.
     */
    where: KpiTargetWhereUniqueInput
  }

  /**
   * KpiTarget deleteMany
   */
  export type KpiTargetDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which KpiTargets to delete
     */
    where?: KpiTargetWhereInput
    /**
     * Limit how many KpiTargets to delete.
     */
    limit?: number
  }

  /**
   * KpiTarget without action
   */
  export type KpiTargetDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiTarget
     */
    select?: KpiTargetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiTarget
     */
    omit?: KpiTargetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiTargetInclude<ExtArgs> | null
  }


  /**
   * Model KpiResult
   */

  export type AggregateKpiResult = {
    _count: KpiResultCountAggregateOutputType | null
    _avg: KpiResultAvgAggregateOutputType | null
    _sum: KpiResultSumAggregateOutputType | null
    _min: KpiResultMinAggregateOutputType | null
    _max: KpiResultMaxAggregateOutputType | null
  }

  export type KpiResultAvgAggregateOutputType = {
    id: number | null
    kpiId: number | null
    departmentId: number | null
    fiscalYear: number | null
    month: number | null
    quarter: number | null
    numerator: number | null
    denominator: number | null
    actualValue: number | null
    submittedById: number | null
    approvedById: number | null
  }

  export type KpiResultSumAggregateOutputType = {
    id: number | null
    kpiId: number | null
    departmentId: number | null
    fiscalYear: number | null
    month: number | null
    quarter: number | null
    numerator: number | null
    denominator: number | null
    actualValue: number | null
    submittedById: number | null
    approvedById: number | null
  }

  export type KpiResultMinAggregateOutputType = {
    id: number | null
    kpiId: number | null
    departmentId: number | null
    fiscalYear: number | null
    month: number | null
    quarter: number | null
    numerator: number | null
    denominator: number | null
    actualValue: number | null
    status: string | null
    remarks: string | null
    submittedAt: Date | null
    submittedById: number | null
    approvedAt: Date | null
    approvedById: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type KpiResultMaxAggregateOutputType = {
    id: number | null
    kpiId: number | null
    departmentId: number | null
    fiscalYear: number | null
    month: number | null
    quarter: number | null
    numerator: number | null
    denominator: number | null
    actualValue: number | null
    status: string | null
    remarks: string | null
    submittedAt: Date | null
    submittedById: number | null
    approvedAt: Date | null
    approvedById: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type KpiResultCountAggregateOutputType = {
    id: number
    kpiId: number
    departmentId: number
    fiscalYear: number
    month: number
    quarter: number
    numerator: number
    denominator: number
    actualValue: number
    status: number
    remarks: number
    submittedAt: number
    submittedById: number
    approvedAt: number
    approvedById: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type KpiResultAvgAggregateInputType = {
    id?: true
    kpiId?: true
    departmentId?: true
    fiscalYear?: true
    month?: true
    quarter?: true
    numerator?: true
    denominator?: true
    actualValue?: true
    submittedById?: true
    approvedById?: true
  }

  export type KpiResultSumAggregateInputType = {
    id?: true
    kpiId?: true
    departmentId?: true
    fiscalYear?: true
    month?: true
    quarter?: true
    numerator?: true
    denominator?: true
    actualValue?: true
    submittedById?: true
    approvedById?: true
  }

  export type KpiResultMinAggregateInputType = {
    id?: true
    kpiId?: true
    departmentId?: true
    fiscalYear?: true
    month?: true
    quarter?: true
    numerator?: true
    denominator?: true
    actualValue?: true
    status?: true
    remarks?: true
    submittedAt?: true
    submittedById?: true
    approvedAt?: true
    approvedById?: true
    createdAt?: true
    updatedAt?: true
  }

  export type KpiResultMaxAggregateInputType = {
    id?: true
    kpiId?: true
    departmentId?: true
    fiscalYear?: true
    month?: true
    quarter?: true
    numerator?: true
    denominator?: true
    actualValue?: true
    status?: true
    remarks?: true
    submittedAt?: true
    submittedById?: true
    approvedAt?: true
    approvedById?: true
    createdAt?: true
    updatedAt?: true
  }

  export type KpiResultCountAggregateInputType = {
    id?: true
    kpiId?: true
    departmentId?: true
    fiscalYear?: true
    month?: true
    quarter?: true
    numerator?: true
    denominator?: true
    actualValue?: true
    status?: true
    remarks?: true
    submittedAt?: true
    submittedById?: true
    approvedAt?: true
    approvedById?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type KpiResultAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which KpiResult to aggregate.
     */
    where?: KpiResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KpiResults to fetch.
     */
    orderBy?: KpiResultOrderByWithRelationInput | KpiResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: KpiResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KpiResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KpiResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned KpiResults
    **/
    _count?: true | KpiResultCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: KpiResultAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: KpiResultSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: KpiResultMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: KpiResultMaxAggregateInputType
  }

  export type GetKpiResultAggregateType<T extends KpiResultAggregateArgs> = {
        [P in keyof T & keyof AggregateKpiResult]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateKpiResult[P]>
      : GetScalarType<T[P], AggregateKpiResult[P]>
  }




  export type KpiResultGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KpiResultWhereInput
    orderBy?: KpiResultOrderByWithAggregationInput | KpiResultOrderByWithAggregationInput[]
    by: KpiResultScalarFieldEnum[] | KpiResultScalarFieldEnum
    having?: KpiResultScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: KpiResultCountAggregateInputType | true
    _avg?: KpiResultAvgAggregateInputType
    _sum?: KpiResultSumAggregateInputType
    _min?: KpiResultMinAggregateInputType
    _max?: KpiResultMaxAggregateInputType
  }

  export type KpiResultGroupByOutputType = {
    id: number
    kpiId: number
    departmentId: number
    fiscalYear: number
    month: number | null
    quarter: number | null
    numerator: number | null
    denominator: number | null
    actualValue: number
    status: string
    remarks: string | null
    submittedAt: Date | null
    submittedById: number | null
    approvedAt: Date | null
    approvedById: number | null
    createdAt: Date
    updatedAt: Date
    _count: KpiResultCountAggregateOutputType | null
    _avg: KpiResultAvgAggregateOutputType | null
    _sum: KpiResultSumAggregateOutputType | null
    _min: KpiResultMinAggregateOutputType | null
    _max: KpiResultMaxAggregateOutputType | null
  }

  type GetKpiResultGroupByPayload<T extends KpiResultGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<KpiResultGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof KpiResultGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], KpiResultGroupByOutputType[P]>
            : GetScalarType<T[P], KpiResultGroupByOutputType[P]>
        }
      >
    >


  export type KpiResultSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kpiId?: boolean
    departmentId?: boolean
    fiscalYear?: boolean
    month?: boolean
    quarter?: boolean
    numerator?: boolean
    denominator?: boolean
    actualValue?: boolean
    status?: boolean
    remarks?: boolean
    submittedAt?: boolean
    submittedById?: boolean
    approvedAt?: boolean
    approvedById?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    kpi?: boolean | KpiDefaultArgs<ExtArgs>
    department?: boolean | DepartmentDefaultArgs<ExtArgs>
    submittedBy?: boolean | KpiResult$submittedByArgs<ExtArgs>
    approvedBy?: boolean | KpiResult$approvedByArgs<ExtArgs>
  }, ExtArgs["result"]["kpiResult"]>

  export type KpiResultSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kpiId?: boolean
    departmentId?: boolean
    fiscalYear?: boolean
    month?: boolean
    quarter?: boolean
    numerator?: boolean
    denominator?: boolean
    actualValue?: boolean
    status?: boolean
    remarks?: boolean
    submittedAt?: boolean
    submittedById?: boolean
    approvedAt?: boolean
    approvedById?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    kpi?: boolean | KpiDefaultArgs<ExtArgs>
    department?: boolean | DepartmentDefaultArgs<ExtArgs>
    submittedBy?: boolean | KpiResult$submittedByArgs<ExtArgs>
    approvedBy?: boolean | KpiResult$approvedByArgs<ExtArgs>
  }, ExtArgs["result"]["kpiResult"]>

  export type KpiResultSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    kpiId?: boolean
    departmentId?: boolean
    fiscalYear?: boolean
    month?: boolean
    quarter?: boolean
    numerator?: boolean
    denominator?: boolean
    actualValue?: boolean
    status?: boolean
    remarks?: boolean
    submittedAt?: boolean
    submittedById?: boolean
    approvedAt?: boolean
    approvedById?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    kpi?: boolean | KpiDefaultArgs<ExtArgs>
    department?: boolean | DepartmentDefaultArgs<ExtArgs>
    submittedBy?: boolean | KpiResult$submittedByArgs<ExtArgs>
    approvedBy?: boolean | KpiResult$approvedByArgs<ExtArgs>
  }, ExtArgs["result"]["kpiResult"]>

  export type KpiResultSelectScalar = {
    id?: boolean
    kpiId?: boolean
    departmentId?: boolean
    fiscalYear?: boolean
    month?: boolean
    quarter?: boolean
    numerator?: boolean
    denominator?: boolean
    actualValue?: boolean
    status?: boolean
    remarks?: boolean
    submittedAt?: boolean
    submittedById?: boolean
    approvedAt?: boolean
    approvedById?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type KpiResultOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "kpiId" | "departmentId" | "fiscalYear" | "month" | "quarter" | "numerator" | "denominator" | "actualValue" | "status" | "remarks" | "submittedAt" | "submittedById" | "approvedAt" | "approvedById" | "createdAt" | "updatedAt", ExtArgs["result"]["kpiResult"]>
  export type KpiResultInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    kpi?: boolean | KpiDefaultArgs<ExtArgs>
    department?: boolean | DepartmentDefaultArgs<ExtArgs>
    submittedBy?: boolean | KpiResult$submittedByArgs<ExtArgs>
    approvedBy?: boolean | KpiResult$approvedByArgs<ExtArgs>
  }
  export type KpiResultIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    kpi?: boolean | KpiDefaultArgs<ExtArgs>
    department?: boolean | DepartmentDefaultArgs<ExtArgs>
    submittedBy?: boolean | KpiResult$submittedByArgs<ExtArgs>
    approvedBy?: boolean | KpiResult$approvedByArgs<ExtArgs>
  }
  export type KpiResultIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    kpi?: boolean | KpiDefaultArgs<ExtArgs>
    department?: boolean | DepartmentDefaultArgs<ExtArgs>
    submittedBy?: boolean | KpiResult$submittedByArgs<ExtArgs>
    approvedBy?: boolean | KpiResult$approvedByArgs<ExtArgs>
  }

  export type $KpiResultPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "KpiResult"
    objects: {
      kpi: Prisma.$KpiPayload<ExtArgs>
      department: Prisma.$DepartmentPayload<ExtArgs>
      submittedBy: Prisma.$UserPayload<ExtArgs> | null
      approvedBy: Prisma.$UserPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      kpiId: number
      departmentId: number
      fiscalYear: number
      month: number | null
      quarter: number | null
      numerator: number | null
      denominator: number | null
      actualValue: number
      status: string
      remarks: string | null
      submittedAt: Date | null
      submittedById: number | null
      approvedAt: Date | null
      approvedById: number | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["kpiResult"]>
    composites: {}
  }

  type KpiResultGetPayload<S extends boolean | null | undefined | KpiResultDefaultArgs> = $Result.GetResult<Prisma.$KpiResultPayload, S>

  type KpiResultCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<KpiResultFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: KpiResultCountAggregateInputType | true
    }

  export interface KpiResultDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['KpiResult'], meta: { name: 'KpiResult' } }
    /**
     * Find zero or one KpiResult that matches the filter.
     * @param {KpiResultFindUniqueArgs} args - Arguments to find a KpiResult
     * @example
     * // Get one KpiResult
     * const kpiResult = await prisma.kpiResult.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends KpiResultFindUniqueArgs>(args: SelectSubset<T, KpiResultFindUniqueArgs<ExtArgs>>): Prisma__KpiResultClient<$Result.GetResult<Prisma.$KpiResultPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one KpiResult that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {KpiResultFindUniqueOrThrowArgs} args - Arguments to find a KpiResult
     * @example
     * // Get one KpiResult
     * const kpiResult = await prisma.kpiResult.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends KpiResultFindUniqueOrThrowArgs>(args: SelectSubset<T, KpiResultFindUniqueOrThrowArgs<ExtArgs>>): Prisma__KpiResultClient<$Result.GetResult<Prisma.$KpiResultPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first KpiResult that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiResultFindFirstArgs} args - Arguments to find a KpiResult
     * @example
     * // Get one KpiResult
     * const kpiResult = await prisma.kpiResult.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends KpiResultFindFirstArgs>(args?: SelectSubset<T, KpiResultFindFirstArgs<ExtArgs>>): Prisma__KpiResultClient<$Result.GetResult<Prisma.$KpiResultPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first KpiResult that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiResultFindFirstOrThrowArgs} args - Arguments to find a KpiResult
     * @example
     * // Get one KpiResult
     * const kpiResult = await prisma.kpiResult.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends KpiResultFindFirstOrThrowArgs>(args?: SelectSubset<T, KpiResultFindFirstOrThrowArgs<ExtArgs>>): Prisma__KpiResultClient<$Result.GetResult<Prisma.$KpiResultPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more KpiResults that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiResultFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all KpiResults
     * const kpiResults = await prisma.kpiResult.findMany()
     * 
     * // Get first 10 KpiResults
     * const kpiResults = await prisma.kpiResult.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const kpiResultWithIdOnly = await prisma.kpiResult.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends KpiResultFindManyArgs>(args?: SelectSubset<T, KpiResultFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a KpiResult.
     * @param {KpiResultCreateArgs} args - Arguments to create a KpiResult.
     * @example
     * // Create one KpiResult
     * const KpiResult = await prisma.kpiResult.create({
     *   data: {
     *     // ... data to create a KpiResult
     *   }
     * })
     * 
     */
    create<T extends KpiResultCreateArgs>(args: SelectSubset<T, KpiResultCreateArgs<ExtArgs>>): Prisma__KpiResultClient<$Result.GetResult<Prisma.$KpiResultPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many KpiResults.
     * @param {KpiResultCreateManyArgs} args - Arguments to create many KpiResults.
     * @example
     * // Create many KpiResults
     * const kpiResult = await prisma.kpiResult.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends KpiResultCreateManyArgs>(args?: SelectSubset<T, KpiResultCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many KpiResults and returns the data saved in the database.
     * @param {KpiResultCreateManyAndReturnArgs} args - Arguments to create many KpiResults.
     * @example
     * // Create many KpiResults
     * const kpiResult = await prisma.kpiResult.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many KpiResults and only return the `id`
     * const kpiResultWithIdOnly = await prisma.kpiResult.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends KpiResultCreateManyAndReturnArgs>(args?: SelectSubset<T, KpiResultCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiResultPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a KpiResult.
     * @param {KpiResultDeleteArgs} args - Arguments to delete one KpiResult.
     * @example
     * // Delete one KpiResult
     * const KpiResult = await prisma.kpiResult.delete({
     *   where: {
     *     // ... filter to delete one KpiResult
     *   }
     * })
     * 
     */
    delete<T extends KpiResultDeleteArgs>(args: SelectSubset<T, KpiResultDeleteArgs<ExtArgs>>): Prisma__KpiResultClient<$Result.GetResult<Prisma.$KpiResultPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one KpiResult.
     * @param {KpiResultUpdateArgs} args - Arguments to update one KpiResult.
     * @example
     * // Update one KpiResult
     * const kpiResult = await prisma.kpiResult.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends KpiResultUpdateArgs>(args: SelectSubset<T, KpiResultUpdateArgs<ExtArgs>>): Prisma__KpiResultClient<$Result.GetResult<Prisma.$KpiResultPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more KpiResults.
     * @param {KpiResultDeleteManyArgs} args - Arguments to filter KpiResults to delete.
     * @example
     * // Delete a few KpiResults
     * const { count } = await prisma.kpiResult.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends KpiResultDeleteManyArgs>(args?: SelectSubset<T, KpiResultDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more KpiResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiResultUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many KpiResults
     * const kpiResult = await prisma.kpiResult.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends KpiResultUpdateManyArgs>(args: SelectSubset<T, KpiResultUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more KpiResults and returns the data updated in the database.
     * @param {KpiResultUpdateManyAndReturnArgs} args - Arguments to update many KpiResults.
     * @example
     * // Update many KpiResults
     * const kpiResult = await prisma.kpiResult.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more KpiResults and only return the `id`
     * const kpiResultWithIdOnly = await prisma.kpiResult.updateManyAndReturn({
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
    updateManyAndReturn<T extends KpiResultUpdateManyAndReturnArgs>(args: SelectSubset<T, KpiResultUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiResultPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one KpiResult.
     * @param {KpiResultUpsertArgs} args - Arguments to update or create a KpiResult.
     * @example
     * // Update or create a KpiResult
     * const kpiResult = await prisma.kpiResult.upsert({
     *   create: {
     *     // ... data to create a KpiResult
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the KpiResult we want to update
     *   }
     * })
     */
    upsert<T extends KpiResultUpsertArgs>(args: SelectSubset<T, KpiResultUpsertArgs<ExtArgs>>): Prisma__KpiResultClient<$Result.GetResult<Prisma.$KpiResultPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of KpiResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiResultCountArgs} args - Arguments to filter KpiResults to count.
     * @example
     * // Count the number of KpiResults
     * const count = await prisma.kpiResult.count({
     *   where: {
     *     // ... the filter for the KpiResults we want to count
     *   }
     * })
    **/
    count<T extends KpiResultCountArgs>(
      args?: Subset<T, KpiResultCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], KpiResultCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a KpiResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiResultAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends KpiResultAggregateArgs>(args: Subset<T, KpiResultAggregateArgs>): Prisma.PrismaPromise<GetKpiResultAggregateType<T>>

    /**
     * Group by KpiResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiResultGroupByArgs} args - Group by arguments.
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
      T extends KpiResultGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: KpiResultGroupByArgs['orderBy'] }
        : { orderBy?: KpiResultGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, KpiResultGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetKpiResultGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the KpiResult model
   */
  readonly fields: KpiResultFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for KpiResult.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__KpiResultClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    kpi<T extends KpiDefaultArgs<ExtArgs> = {}>(args?: Subset<T, KpiDefaultArgs<ExtArgs>>): Prisma__KpiClient<$Result.GetResult<Prisma.$KpiPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    department<T extends DepartmentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DepartmentDefaultArgs<ExtArgs>>): Prisma__DepartmentClient<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    submittedBy<T extends KpiResult$submittedByArgs<ExtArgs> = {}>(args?: Subset<T, KpiResult$submittedByArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    approvedBy<T extends KpiResult$approvedByArgs<ExtArgs> = {}>(args?: Subset<T, KpiResult$approvedByArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the KpiResult model
   */
  interface KpiResultFieldRefs {
    readonly id: FieldRef<"KpiResult", 'Int'>
    readonly kpiId: FieldRef<"KpiResult", 'Int'>
    readonly departmentId: FieldRef<"KpiResult", 'Int'>
    readonly fiscalYear: FieldRef<"KpiResult", 'Int'>
    readonly month: FieldRef<"KpiResult", 'Int'>
    readonly quarter: FieldRef<"KpiResult", 'Int'>
    readonly numerator: FieldRef<"KpiResult", 'Float'>
    readonly denominator: FieldRef<"KpiResult", 'Float'>
    readonly actualValue: FieldRef<"KpiResult", 'Float'>
    readonly status: FieldRef<"KpiResult", 'String'>
    readonly remarks: FieldRef<"KpiResult", 'String'>
    readonly submittedAt: FieldRef<"KpiResult", 'DateTime'>
    readonly submittedById: FieldRef<"KpiResult", 'Int'>
    readonly approvedAt: FieldRef<"KpiResult", 'DateTime'>
    readonly approvedById: FieldRef<"KpiResult", 'Int'>
    readonly createdAt: FieldRef<"KpiResult", 'DateTime'>
    readonly updatedAt: FieldRef<"KpiResult", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * KpiResult findUnique
   */
  export type KpiResultFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiResult
     */
    select?: KpiResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiResult
     */
    omit?: KpiResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiResultInclude<ExtArgs> | null
    /**
     * Filter, which KpiResult to fetch.
     */
    where: KpiResultWhereUniqueInput
  }

  /**
   * KpiResult findUniqueOrThrow
   */
  export type KpiResultFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiResult
     */
    select?: KpiResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiResult
     */
    omit?: KpiResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiResultInclude<ExtArgs> | null
    /**
     * Filter, which KpiResult to fetch.
     */
    where: KpiResultWhereUniqueInput
  }

  /**
   * KpiResult findFirst
   */
  export type KpiResultFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiResult
     */
    select?: KpiResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiResult
     */
    omit?: KpiResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiResultInclude<ExtArgs> | null
    /**
     * Filter, which KpiResult to fetch.
     */
    where?: KpiResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KpiResults to fetch.
     */
    orderBy?: KpiResultOrderByWithRelationInput | KpiResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for KpiResults.
     */
    cursor?: KpiResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KpiResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KpiResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KpiResults.
     */
    distinct?: KpiResultScalarFieldEnum | KpiResultScalarFieldEnum[]
  }

  /**
   * KpiResult findFirstOrThrow
   */
  export type KpiResultFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiResult
     */
    select?: KpiResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiResult
     */
    omit?: KpiResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiResultInclude<ExtArgs> | null
    /**
     * Filter, which KpiResult to fetch.
     */
    where?: KpiResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KpiResults to fetch.
     */
    orderBy?: KpiResultOrderByWithRelationInput | KpiResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for KpiResults.
     */
    cursor?: KpiResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KpiResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KpiResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KpiResults.
     */
    distinct?: KpiResultScalarFieldEnum | KpiResultScalarFieldEnum[]
  }

  /**
   * KpiResult findMany
   */
  export type KpiResultFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiResult
     */
    select?: KpiResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiResult
     */
    omit?: KpiResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiResultInclude<ExtArgs> | null
    /**
     * Filter, which KpiResults to fetch.
     */
    where?: KpiResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KpiResults to fetch.
     */
    orderBy?: KpiResultOrderByWithRelationInput | KpiResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing KpiResults.
     */
    cursor?: KpiResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KpiResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KpiResults.
     */
    skip?: number
    distinct?: KpiResultScalarFieldEnum | KpiResultScalarFieldEnum[]
  }

  /**
   * KpiResult create
   */
  export type KpiResultCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiResult
     */
    select?: KpiResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiResult
     */
    omit?: KpiResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiResultInclude<ExtArgs> | null
    /**
     * The data needed to create a KpiResult.
     */
    data: XOR<KpiResultCreateInput, KpiResultUncheckedCreateInput>
  }

  /**
   * KpiResult createMany
   */
  export type KpiResultCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many KpiResults.
     */
    data: KpiResultCreateManyInput | KpiResultCreateManyInput[]
  }

  /**
   * KpiResult createManyAndReturn
   */
  export type KpiResultCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiResult
     */
    select?: KpiResultSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the KpiResult
     */
    omit?: KpiResultOmit<ExtArgs> | null
    /**
     * The data used to create many KpiResults.
     */
    data: KpiResultCreateManyInput | KpiResultCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiResultIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * KpiResult update
   */
  export type KpiResultUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiResult
     */
    select?: KpiResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiResult
     */
    omit?: KpiResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiResultInclude<ExtArgs> | null
    /**
     * The data needed to update a KpiResult.
     */
    data: XOR<KpiResultUpdateInput, KpiResultUncheckedUpdateInput>
    /**
     * Choose, which KpiResult to update.
     */
    where: KpiResultWhereUniqueInput
  }

  /**
   * KpiResult updateMany
   */
  export type KpiResultUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update KpiResults.
     */
    data: XOR<KpiResultUpdateManyMutationInput, KpiResultUncheckedUpdateManyInput>
    /**
     * Filter which KpiResults to update
     */
    where?: KpiResultWhereInput
    /**
     * Limit how many KpiResults to update.
     */
    limit?: number
  }

  /**
   * KpiResult updateManyAndReturn
   */
  export type KpiResultUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiResult
     */
    select?: KpiResultSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the KpiResult
     */
    omit?: KpiResultOmit<ExtArgs> | null
    /**
     * The data used to update KpiResults.
     */
    data: XOR<KpiResultUpdateManyMutationInput, KpiResultUncheckedUpdateManyInput>
    /**
     * Filter which KpiResults to update
     */
    where?: KpiResultWhereInput
    /**
     * Limit how many KpiResults to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiResultIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * KpiResult upsert
   */
  export type KpiResultUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiResult
     */
    select?: KpiResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiResult
     */
    omit?: KpiResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiResultInclude<ExtArgs> | null
    /**
     * The filter to search for the KpiResult to update in case it exists.
     */
    where: KpiResultWhereUniqueInput
    /**
     * In case the KpiResult found by the `where` argument doesn't exist, create a new KpiResult with this data.
     */
    create: XOR<KpiResultCreateInput, KpiResultUncheckedCreateInput>
    /**
     * In case the KpiResult was found with the provided `where` argument, update it with this data.
     */
    update: XOR<KpiResultUpdateInput, KpiResultUncheckedUpdateInput>
  }

  /**
   * KpiResult delete
   */
  export type KpiResultDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiResult
     */
    select?: KpiResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiResult
     */
    omit?: KpiResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiResultInclude<ExtArgs> | null
    /**
     * Filter which KpiResult to delete.
     */
    where: KpiResultWhereUniqueInput
  }

  /**
   * KpiResult deleteMany
   */
  export type KpiResultDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which KpiResults to delete
     */
    where?: KpiResultWhereInput
    /**
     * Limit how many KpiResults to delete.
     */
    limit?: number
  }

  /**
   * KpiResult.submittedBy
   */
  export type KpiResult$submittedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * KpiResult.approvedBy
   */
  export type KpiResult$approvedByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
  }

  /**
   * KpiResult without action
   */
  export type KpiResultDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiResult
     */
    select?: KpiResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiResult
     */
    omit?: KpiResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiResultInclude<ExtArgs> | null
  }


  /**
   * Model Role
   */

  export type AggregateRole = {
    _count: RoleCountAggregateOutputType | null
    _avg: RoleAvgAggregateOutputType | null
    _sum: RoleSumAggregateOutputType | null
    _min: RoleMinAggregateOutputType | null
    _max: RoleMaxAggregateOutputType | null
  }

  export type RoleAvgAggregateOutputType = {
    id: number | null
  }

  export type RoleSumAggregateOutputType = {
    id: number | null
  }

  export type RoleMinAggregateOutputType = {
    id: number | null
    code: string | null
    name: string | null
    description: string | null
    permissions: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RoleMaxAggregateOutputType = {
    id: number | null
    code: string | null
    name: string | null
    description: string | null
    permissions: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RoleCountAggregateOutputType = {
    id: number
    code: number
    name: number
    description: number
    permissions: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RoleAvgAggregateInputType = {
    id?: true
  }

  export type RoleSumAggregateInputType = {
    id?: true
  }

  export type RoleMinAggregateInputType = {
    id?: true
    code?: true
    name?: true
    description?: true
    permissions?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RoleMaxAggregateInputType = {
    id?: true
    code?: true
    name?: true
    description?: true
    permissions?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RoleCountAggregateInputType = {
    id?: true
    code?: true
    name?: true
    description?: true
    permissions?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RoleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Role to aggregate.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Roles
    **/
    _count?: true | RoleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RoleAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RoleSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RoleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RoleMaxAggregateInputType
  }

  export type GetRoleAggregateType<T extends RoleAggregateArgs> = {
        [P in keyof T & keyof AggregateRole]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRole[P]>
      : GetScalarType<T[P], AggregateRole[P]>
  }




  export type RoleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RoleWhereInput
    orderBy?: RoleOrderByWithAggregationInput | RoleOrderByWithAggregationInput[]
    by: RoleScalarFieldEnum[] | RoleScalarFieldEnum
    having?: RoleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RoleCountAggregateInputType | true
    _avg?: RoleAvgAggregateInputType
    _sum?: RoleSumAggregateInputType
    _min?: RoleMinAggregateInputType
    _max?: RoleMaxAggregateInputType
  }

  export type RoleGroupByOutputType = {
    id: number
    code: string
    name: string
    description: string | null
    permissions: string | null
    createdAt: Date
    updatedAt: Date
    _count: RoleCountAggregateOutputType | null
    _avg: RoleAvgAggregateOutputType | null
    _sum: RoleSumAggregateOutputType | null
    _min: RoleMinAggregateOutputType | null
    _max: RoleMaxAggregateOutputType | null
  }

  type GetRoleGroupByPayload<T extends RoleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RoleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RoleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RoleGroupByOutputType[P]>
            : GetScalarType<T[P], RoleGroupByOutputType[P]>
        }
      >
    >


  export type RoleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    description?: boolean
    permissions?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    users?: boolean | Role$usersArgs<ExtArgs>
    _count?: boolean | RoleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["role"]>

  export type RoleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    description?: boolean
    permissions?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["role"]>

  export type RoleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    description?: boolean
    permissions?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["role"]>

  export type RoleSelectScalar = {
    id?: boolean
    code?: boolean
    name?: boolean
    description?: boolean
    permissions?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type RoleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "name" | "description" | "permissions" | "createdAt" | "updatedAt", ExtArgs["result"]["role"]>
  export type RoleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | Role$usersArgs<ExtArgs>
    _count?: boolean | RoleCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RoleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type RoleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $RolePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Role"
    objects: {
      users: Prisma.$UserPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      code: string
      name: string
      description: string | null
      permissions: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["role"]>
    composites: {}
  }

  type RoleGetPayload<S extends boolean | null | undefined | RoleDefaultArgs> = $Result.GetResult<Prisma.$RolePayload, S>

  type RoleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RoleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RoleCountAggregateInputType | true
    }

  export interface RoleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Role'], meta: { name: 'Role' } }
    /**
     * Find zero or one Role that matches the filter.
     * @param {RoleFindUniqueArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RoleFindUniqueArgs>(args: SelectSubset<T, RoleFindUniqueArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Role that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RoleFindUniqueOrThrowArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RoleFindUniqueOrThrowArgs>(args: SelectSubset<T, RoleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Role that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindFirstArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RoleFindFirstArgs>(args?: SelectSubset<T, RoleFindFirstArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Role that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindFirstOrThrowArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RoleFindFirstOrThrowArgs>(args?: SelectSubset<T, RoleFindFirstOrThrowArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Roles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Roles
     * const roles = await prisma.role.findMany()
     * 
     * // Get first 10 Roles
     * const roles = await prisma.role.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const roleWithIdOnly = await prisma.role.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RoleFindManyArgs>(args?: SelectSubset<T, RoleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Role.
     * @param {RoleCreateArgs} args - Arguments to create a Role.
     * @example
     * // Create one Role
     * const Role = await prisma.role.create({
     *   data: {
     *     // ... data to create a Role
     *   }
     * })
     * 
     */
    create<T extends RoleCreateArgs>(args: SelectSubset<T, RoleCreateArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Roles.
     * @param {RoleCreateManyArgs} args - Arguments to create many Roles.
     * @example
     * // Create many Roles
     * const role = await prisma.role.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RoleCreateManyArgs>(args?: SelectSubset<T, RoleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Roles and returns the data saved in the database.
     * @param {RoleCreateManyAndReturnArgs} args - Arguments to create many Roles.
     * @example
     * // Create many Roles
     * const role = await prisma.role.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Roles and only return the `id`
     * const roleWithIdOnly = await prisma.role.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RoleCreateManyAndReturnArgs>(args?: SelectSubset<T, RoleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Role.
     * @param {RoleDeleteArgs} args - Arguments to delete one Role.
     * @example
     * // Delete one Role
     * const Role = await prisma.role.delete({
     *   where: {
     *     // ... filter to delete one Role
     *   }
     * })
     * 
     */
    delete<T extends RoleDeleteArgs>(args: SelectSubset<T, RoleDeleteArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Role.
     * @param {RoleUpdateArgs} args - Arguments to update one Role.
     * @example
     * // Update one Role
     * const role = await prisma.role.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RoleUpdateArgs>(args: SelectSubset<T, RoleUpdateArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Roles.
     * @param {RoleDeleteManyArgs} args - Arguments to filter Roles to delete.
     * @example
     * // Delete a few Roles
     * const { count } = await prisma.role.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RoleDeleteManyArgs>(args?: SelectSubset<T, RoleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Roles
     * const role = await prisma.role.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RoleUpdateManyArgs>(args: SelectSubset<T, RoleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Roles and returns the data updated in the database.
     * @param {RoleUpdateManyAndReturnArgs} args - Arguments to update many Roles.
     * @example
     * // Update many Roles
     * const role = await prisma.role.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Roles and only return the `id`
     * const roleWithIdOnly = await prisma.role.updateManyAndReturn({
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
    updateManyAndReturn<T extends RoleUpdateManyAndReturnArgs>(args: SelectSubset<T, RoleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Role.
     * @param {RoleUpsertArgs} args - Arguments to update or create a Role.
     * @example
     * // Update or create a Role
     * const role = await prisma.role.upsert({
     *   create: {
     *     // ... data to create a Role
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Role we want to update
     *   }
     * })
     */
    upsert<T extends RoleUpsertArgs>(args: SelectSubset<T, RoleUpsertArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleCountArgs} args - Arguments to filter Roles to count.
     * @example
     * // Count the number of Roles
     * const count = await prisma.role.count({
     *   where: {
     *     // ... the filter for the Roles we want to count
     *   }
     * })
    **/
    count<T extends RoleCountArgs>(
      args?: Subset<T, RoleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RoleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Role.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RoleAggregateArgs>(args: Subset<T, RoleAggregateArgs>): Prisma.PrismaPromise<GetRoleAggregateType<T>>

    /**
     * Group by Role.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleGroupByArgs} args - Group by arguments.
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
      T extends RoleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RoleGroupByArgs['orderBy'] }
        : { orderBy?: RoleGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, RoleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRoleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Role model
   */
  readonly fields: RoleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Role.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RoleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends Role$usersArgs<ExtArgs> = {}>(args?: Subset<T, Role$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Role model
   */
  interface RoleFieldRefs {
    readonly id: FieldRef<"Role", 'Int'>
    readonly code: FieldRef<"Role", 'String'>
    readonly name: FieldRef<"Role", 'String'>
    readonly description: FieldRef<"Role", 'String'>
    readonly permissions: FieldRef<"Role", 'String'>
    readonly createdAt: FieldRef<"Role", 'DateTime'>
    readonly updatedAt: FieldRef<"Role", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Role findUnique
   */
  export type RoleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role findUniqueOrThrow
   */
  export type RoleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role findFirst
   */
  export type RoleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role findFirstOrThrow
   */
  export type RoleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role findMany
   */
  export type RoleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Roles to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role create
   */
  export type RoleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The data needed to create a Role.
     */
    data: XOR<RoleCreateInput, RoleUncheckedCreateInput>
  }

  /**
   * Role createMany
   */
  export type RoleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Roles.
     */
    data: RoleCreateManyInput | RoleCreateManyInput[]
  }

  /**
   * Role createManyAndReturn
   */
  export type RoleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * The data used to create many Roles.
     */
    data: RoleCreateManyInput | RoleCreateManyInput[]
  }

  /**
   * Role update
   */
  export type RoleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The data needed to update a Role.
     */
    data: XOR<RoleUpdateInput, RoleUncheckedUpdateInput>
    /**
     * Choose, which Role to update.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role updateMany
   */
  export type RoleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Roles.
     */
    data: XOR<RoleUpdateManyMutationInput, RoleUncheckedUpdateManyInput>
    /**
     * Filter which Roles to update
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to update.
     */
    limit?: number
  }

  /**
   * Role updateManyAndReturn
   */
  export type RoleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * The data used to update Roles.
     */
    data: XOR<RoleUpdateManyMutationInput, RoleUncheckedUpdateManyInput>
    /**
     * Filter which Roles to update
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to update.
     */
    limit?: number
  }

  /**
   * Role upsert
   */
  export type RoleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The filter to search for the Role to update in case it exists.
     */
    where: RoleWhereUniqueInput
    /**
     * In case the Role found by the `where` argument doesn't exist, create a new Role with this data.
     */
    create: XOR<RoleCreateInput, RoleUncheckedCreateInput>
    /**
     * In case the Role was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RoleUpdateInput, RoleUncheckedUpdateInput>
  }

  /**
   * Role delete
   */
  export type RoleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter which Role to delete.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role deleteMany
   */
  export type RoleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Roles to delete
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to delete.
     */
    limit?: number
  }

  /**
   * Role.users
   */
  export type Role$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Role without action
   */
  export type RoleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
    hospitalId: number | null
    departmentId: number | null
    roleId: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
    hospitalId: number | null
    departmentId: number | null
    roleId: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    employeeId: string | null
    email: string | null
    password: string | null
    firstName: string | null
    lastName: string | null
    phone: string | null
    position: string | null
    hospitalId: number | null
    departmentId: number | null
    roleId: number | null
    isActive: boolean | null
    lastLoginAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    employeeId: string | null
    email: string | null
    password: string | null
    firstName: string | null
    lastName: string | null
    phone: string | null
    position: string | null
    hospitalId: number | null
    departmentId: number | null
    roleId: number | null
    isActive: boolean | null
    lastLoginAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    employeeId: number
    email: number
    password: number
    firstName: number
    lastName: number
    phone: number
    position: number
    hospitalId: number
    departmentId: number
    roleId: number
    isActive: number
    lastLoginAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
    hospitalId?: true
    departmentId?: true
    roleId?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
    hospitalId?: true
    departmentId?: true
    roleId?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    employeeId?: true
    email?: true
    password?: true
    firstName?: true
    lastName?: true
    phone?: true
    position?: true
    hospitalId?: true
    departmentId?: true
    roleId?: true
    isActive?: true
    lastLoginAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    employeeId?: true
    email?: true
    password?: true
    firstName?: true
    lastName?: true
    phone?: true
    position?: true
    hospitalId?: true
    departmentId?: true
    roleId?: true
    isActive?: true
    lastLoginAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    employeeId?: true
    email?: true
    password?: true
    firstName?: true
    lastName?: true
    phone?: true
    position?: true
    hospitalId?: true
    departmentId?: true
    roleId?: true
    isActive?: true
    lastLoginAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone: string | null
    position: string | null
    hospitalId: number | null
    departmentId: number | null
    roleId: number
    isActive: boolean
    lastLoginAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    employeeId?: boolean
    email?: boolean
    password?: boolean
    firstName?: boolean
    lastName?: boolean
    phone?: boolean
    position?: boolean
    hospitalId?: boolean
    departmentId?: boolean
    roleId?: boolean
    isActive?: boolean
    lastLoginAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    hospital?: boolean | User$hospitalArgs<ExtArgs>
    department?: boolean | User$departmentArgs<ExtArgs>
    role?: boolean | RoleDefaultArgs<ExtArgs>
    submittedResults?: boolean | User$submittedResultsArgs<ExtArgs>
    approvedResults?: boolean | User$approvedResultsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    employeeId?: boolean
    email?: boolean
    password?: boolean
    firstName?: boolean
    lastName?: boolean
    phone?: boolean
    position?: boolean
    hospitalId?: boolean
    departmentId?: boolean
    roleId?: boolean
    isActive?: boolean
    lastLoginAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    hospital?: boolean | User$hospitalArgs<ExtArgs>
    department?: boolean | User$departmentArgs<ExtArgs>
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    employeeId?: boolean
    email?: boolean
    password?: boolean
    firstName?: boolean
    lastName?: boolean
    phone?: boolean
    position?: boolean
    hospitalId?: boolean
    departmentId?: boolean
    roleId?: boolean
    isActive?: boolean
    lastLoginAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    hospital?: boolean | User$hospitalArgs<ExtArgs>
    department?: boolean | User$departmentArgs<ExtArgs>
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    employeeId?: boolean
    email?: boolean
    password?: boolean
    firstName?: boolean
    lastName?: boolean
    phone?: boolean
    position?: boolean
    hospitalId?: boolean
    departmentId?: boolean
    roleId?: boolean
    isActive?: boolean
    lastLoginAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "employeeId" | "email" | "password" | "firstName" | "lastName" | "phone" | "position" | "hospitalId" | "departmentId" | "roleId" | "isActive" | "lastLoginAt" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    hospital?: boolean | User$hospitalArgs<ExtArgs>
    department?: boolean | User$departmentArgs<ExtArgs>
    role?: boolean | RoleDefaultArgs<ExtArgs>
    submittedResults?: boolean | User$submittedResultsArgs<ExtArgs>
    approvedResults?: boolean | User$approvedResultsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    hospital?: boolean | User$hospitalArgs<ExtArgs>
    department?: boolean | User$departmentArgs<ExtArgs>
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    hospital?: boolean | User$hospitalArgs<ExtArgs>
    department?: boolean | User$departmentArgs<ExtArgs>
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      hospital: Prisma.$HospitalPayload<ExtArgs> | null
      department: Prisma.$DepartmentPayload<ExtArgs> | null
      role: Prisma.$RolePayload<ExtArgs>
      submittedResults: Prisma.$KpiResultPayload<ExtArgs>[]
      approvedResults: Prisma.$KpiResultPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      employeeId: string
      email: string
      password: string
      firstName: string
      lastName: string
      phone: string | null
      position: string | null
      hospitalId: number | null
      departmentId: number | null
      roleId: number
      isActive: boolean
      lastLoginAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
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
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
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
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    hospital<T extends User$hospitalArgs<ExtArgs> = {}>(args?: Subset<T, User$hospitalArgs<ExtArgs>>): Prisma__HospitalClient<$Result.GetResult<Prisma.$HospitalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    department<T extends User$departmentArgs<ExtArgs> = {}>(args?: Subset<T, User$departmentArgs<ExtArgs>>): Prisma__DepartmentClient<$Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    role<T extends RoleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RoleDefaultArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    submittedResults<T extends User$submittedResultsArgs<ExtArgs> = {}>(args?: Subset<T, User$submittedResultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    approvedResults<T extends User$approvedResultsArgs<ExtArgs> = {}>(args?: Subset<T, User$approvedResultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiResultPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly employeeId: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly firstName: FieldRef<"User", 'String'>
    readonly lastName: FieldRef<"User", 'String'>
    readonly phone: FieldRef<"User", 'String'>
    readonly position: FieldRef<"User", 'String'>
    readonly hospitalId: FieldRef<"User", 'Int'>
    readonly departmentId: FieldRef<"User", 'Int'>
    readonly roleId: FieldRef<"User", 'Int'>
    readonly isActive: FieldRef<"User", 'Boolean'>
    readonly lastLoginAt: FieldRef<"User", 'DateTime'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.hospital
   */
  export type User$hospitalArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Hospital
     */
    select?: HospitalSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Hospital
     */
    omit?: HospitalOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HospitalInclude<ExtArgs> | null
    where?: HospitalWhereInput
  }

  /**
   * User.department
   */
  export type User$departmentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Department
     */
    select?: DepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Department
     */
    omit?: DepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DepartmentInclude<ExtArgs> | null
    where?: DepartmentWhereInput
  }

  /**
   * User.submittedResults
   */
  export type User$submittedResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiResult
     */
    select?: KpiResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiResult
     */
    omit?: KpiResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiResultInclude<ExtArgs> | null
    where?: KpiResultWhereInput
    orderBy?: KpiResultOrderByWithRelationInput | KpiResultOrderByWithRelationInput[]
    cursor?: KpiResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: KpiResultScalarFieldEnum | KpiResultScalarFieldEnum[]
  }

  /**
   * User.approvedResults
   */
  export type User$approvedResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiResult
     */
    select?: KpiResultSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiResult
     */
    omit?: KpiResultOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: KpiResultInclude<ExtArgs> | null
    where?: KpiResultWhereInput
    orderBy?: KpiResultOrderByWithRelationInput | KpiResultOrderByWithRelationInput[]
    cursor?: KpiResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: KpiResultScalarFieldEnum | KpiResultScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model AuditLog
   */

  export type AggregateAuditLog = {
    _count: AuditLogCountAggregateOutputType | null
    _avg: AuditLogAvgAggregateOutputType | null
    _sum: AuditLogSumAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  export type AuditLogAvgAggregateOutputType = {
    id: number | null
    recordId: number | null
    userId: number | null
  }

  export type AuditLogSumAggregateOutputType = {
    id: number | null
    recordId: number | null
    userId: number | null
  }

  export type AuditLogMinAggregateOutputType = {
    id: number | null
    tableName: string | null
    recordId: number | null
    action: string | null
    oldValues: string | null
    newValues: string | null
    userId: number | null
    ipAddress: string | null
    userAgent: string | null
    createdAt: Date | null
  }

  export type AuditLogMaxAggregateOutputType = {
    id: number | null
    tableName: string | null
    recordId: number | null
    action: string | null
    oldValues: string | null
    newValues: string | null
    userId: number | null
    ipAddress: string | null
    userAgent: string | null
    createdAt: Date | null
  }

  export type AuditLogCountAggregateOutputType = {
    id: number
    tableName: number
    recordId: number
    action: number
    oldValues: number
    newValues: number
    userId: number
    ipAddress: number
    userAgent: number
    createdAt: number
    _all: number
  }


  export type AuditLogAvgAggregateInputType = {
    id?: true
    recordId?: true
    userId?: true
  }

  export type AuditLogSumAggregateInputType = {
    id?: true
    recordId?: true
    userId?: true
  }

  export type AuditLogMinAggregateInputType = {
    id?: true
    tableName?: true
    recordId?: true
    action?: true
    oldValues?: true
    newValues?: true
    userId?: true
    ipAddress?: true
    userAgent?: true
    createdAt?: true
  }

  export type AuditLogMaxAggregateInputType = {
    id?: true
    tableName?: true
    recordId?: true
    action?: true
    oldValues?: true
    newValues?: true
    userId?: true
    ipAddress?: true
    userAgent?: true
    createdAt?: true
  }

  export type AuditLogCountAggregateInputType = {
    id?: true
    tableName?: true
    recordId?: true
    action?: true
    oldValues?: true
    newValues?: true
    userId?: true
    ipAddress?: true
    userAgent?: true
    createdAt?: true
    _all?: true
  }

  export type AuditLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLog to aggregate.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AuditLogs
    **/
    _count?: true | AuditLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AuditLogAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AuditLogSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AuditLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AuditLogMaxAggregateInputType
  }

  export type GetAuditLogAggregateType<T extends AuditLogAggregateArgs> = {
        [P in keyof T & keyof AggregateAuditLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAuditLog[P]>
      : GetScalarType<T[P], AggregateAuditLog[P]>
  }




  export type AuditLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithAggregationInput | AuditLogOrderByWithAggregationInput[]
    by: AuditLogScalarFieldEnum[] | AuditLogScalarFieldEnum
    having?: AuditLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AuditLogCountAggregateInputType | true
    _avg?: AuditLogAvgAggregateInputType
    _sum?: AuditLogSumAggregateInputType
    _min?: AuditLogMinAggregateInputType
    _max?: AuditLogMaxAggregateInputType
  }

  export type AuditLogGroupByOutputType = {
    id: number
    tableName: string
    recordId: number
    action: string
    oldValues: string | null
    newValues: string | null
    userId: number | null
    ipAddress: string | null
    userAgent: string | null
    createdAt: Date
    _count: AuditLogCountAggregateOutputType | null
    _avg: AuditLogAvgAggregateOutputType | null
    _sum: AuditLogSumAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  type GetAuditLogGroupByPayload<T extends AuditLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AuditLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AuditLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
            : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
        }
      >
    >


  export type AuditLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tableName?: boolean
    recordId?: boolean
    action?: boolean
    oldValues?: boolean
    newValues?: boolean
    userId?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tableName?: boolean
    recordId?: boolean
    action?: boolean
    oldValues?: boolean
    newValues?: boolean
    userId?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tableName?: boolean
    recordId?: boolean
    action?: boolean
    oldValues?: boolean
    newValues?: boolean
    userId?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectScalar = {
    id?: boolean
    tableName?: boolean
    recordId?: boolean
    action?: boolean
    oldValues?: boolean
    newValues?: boolean
    userId?: boolean
    ipAddress?: boolean
    userAgent?: boolean
    createdAt?: boolean
  }

  export type AuditLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tableName" | "recordId" | "action" | "oldValues" | "newValues" | "userId" | "ipAddress" | "userAgent" | "createdAt", ExtArgs["result"]["auditLog"]>

  export type $AuditLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AuditLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      tableName: string
      recordId: number
      action: string
      oldValues: string | null
      newValues: string | null
      userId: number | null
      ipAddress: string | null
      userAgent: string | null
      createdAt: Date
    }, ExtArgs["result"]["auditLog"]>
    composites: {}
  }

  type AuditLogGetPayload<S extends boolean | null | undefined | AuditLogDefaultArgs> = $Result.GetResult<Prisma.$AuditLogPayload, S>

  type AuditLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AuditLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AuditLogCountAggregateInputType | true
    }

  export interface AuditLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AuditLog'], meta: { name: 'AuditLog' } }
    /**
     * Find zero or one AuditLog that matches the filter.
     * @param {AuditLogFindUniqueArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AuditLogFindUniqueArgs>(args: SelectSubset<T, AuditLogFindUniqueArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AuditLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AuditLogFindUniqueOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AuditLogFindUniqueOrThrowArgs>(args: SelectSubset<T, AuditLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuditLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AuditLogFindFirstArgs>(args?: SelectSubset<T, AuditLogFindFirstArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuditLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AuditLogFindFirstOrThrowArgs>(args?: SelectSubset<T, AuditLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AuditLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AuditLogs
     * const auditLogs = await prisma.auditLog.findMany()
     * 
     * // Get first 10 AuditLogs
     * const auditLogs = await prisma.auditLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AuditLogFindManyArgs>(args?: SelectSubset<T, AuditLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AuditLog.
     * @param {AuditLogCreateArgs} args - Arguments to create a AuditLog.
     * @example
     * // Create one AuditLog
     * const AuditLog = await prisma.auditLog.create({
     *   data: {
     *     // ... data to create a AuditLog
     *   }
     * })
     * 
     */
    create<T extends AuditLogCreateArgs>(args: SelectSubset<T, AuditLogCreateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AuditLogs.
     * @param {AuditLogCreateManyArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AuditLogCreateManyArgs>(args?: SelectSubset<T, AuditLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AuditLogs and returns the data saved in the database.
     * @param {AuditLogCreateManyAndReturnArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AuditLogs and only return the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AuditLogCreateManyAndReturnArgs>(args?: SelectSubset<T, AuditLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AuditLog.
     * @param {AuditLogDeleteArgs} args - Arguments to delete one AuditLog.
     * @example
     * // Delete one AuditLog
     * const AuditLog = await prisma.auditLog.delete({
     *   where: {
     *     // ... filter to delete one AuditLog
     *   }
     * })
     * 
     */
    delete<T extends AuditLogDeleteArgs>(args: SelectSubset<T, AuditLogDeleteArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AuditLog.
     * @param {AuditLogUpdateArgs} args - Arguments to update one AuditLog.
     * @example
     * // Update one AuditLog
     * const auditLog = await prisma.auditLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AuditLogUpdateArgs>(args: SelectSubset<T, AuditLogUpdateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AuditLogs.
     * @param {AuditLogDeleteManyArgs} args - Arguments to filter AuditLogs to delete.
     * @example
     * // Delete a few AuditLogs
     * const { count } = await prisma.auditLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AuditLogDeleteManyArgs>(args?: SelectSubset<T, AuditLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AuditLogs
     * const auditLog = await prisma.auditLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AuditLogUpdateManyArgs>(args: SelectSubset<T, AuditLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditLogs and returns the data updated in the database.
     * @param {AuditLogUpdateManyAndReturnArgs} args - Arguments to update many AuditLogs.
     * @example
     * // Update many AuditLogs
     * const auditLog = await prisma.auditLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AuditLogs and only return the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.updateManyAndReturn({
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
    updateManyAndReturn<T extends AuditLogUpdateManyAndReturnArgs>(args: SelectSubset<T, AuditLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AuditLog.
     * @param {AuditLogUpsertArgs} args - Arguments to update or create a AuditLog.
     * @example
     * // Update or create a AuditLog
     * const auditLog = await prisma.auditLog.upsert({
     *   create: {
     *     // ... data to create a AuditLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AuditLog we want to update
     *   }
     * })
     */
    upsert<T extends AuditLogUpsertArgs>(args: SelectSubset<T, AuditLogUpsertArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogCountArgs} args - Arguments to filter AuditLogs to count.
     * @example
     * // Count the number of AuditLogs
     * const count = await prisma.auditLog.count({
     *   where: {
     *     // ... the filter for the AuditLogs we want to count
     *   }
     * })
    **/
    count<T extends AuditLogCountArgs>(
      args?: Subset<T, AuditLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AuditLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AuditLogAggregateArgs>(args: Subset<T, AuditLogAggregateArgs>): Prisma.PrismaPromise<GetAuditLogAggregateType<T>>

    /**
     * Group by AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogGroupByArgs} args - Group by arguments.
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
      T extends AuditLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AuditLogGroupByArgs['orderBy'] }
        : { orderBy?: AuditLogGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AuditLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuditLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AuditLog model
   */
  readonly fields: AuditLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AuditLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AuditLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the AuditLog model
   */
  interface AuditLogFieldRefs {
    readonly id: FieldRef<"AuditLog", 'Int'>
    readonly tableName: FieldRef<"AuditLog", 'String'>
    readonly recordId: FieldRef<"AuditLog", 'Int'>
    readonly action: FieldRef<"AuditLog", 'String'>
    readonly oldValues: FieldRef<"AuditLog", 'String'>
    readonly newValues: FieldRef<"AuditLog", 'String'>
    readonly userId: FieldRef<"AuditLog", 'Int'>
    readonly ipAddress: FieldRef<"AuditLog", 'String'>
    readonly userAgent: FieldRef<"AuditLog", 'String'>
    readonly createdAt: FieldRef<"AuditLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AuditLog findUnique
   */
  export type AuditLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findUniqueOrThrow
   */
  export type AuditLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findFirst
   */
  export type AuditLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findFirstOrThrow
   */
  export type AuditLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findMany
   */
  export type AuditLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter, which AuditLogs to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog create
   */
  export type AuditLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data needed to create a AuditLog.
     */
    data: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
  }

  /**
   * AuditLog createMany
   */
  export type AuditLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
  }

  /**
   * AuditLog createManyAndReturn
   */
  export type AuditLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
  }

  /**
   * AuditLog update
   */
  export type AuditLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data needed to update a AuditLog.
     */
    data: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
    /**
     * Choose, which AuditLog to update.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog updateMany
   */
  export type AuditLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AuditLogs.
     */
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuditLogs to update
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to update.
     */
    limit?: number
  }

  /**
   * AuditLog updateManyAndReturn
   */
  export type AuditLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data used to update AuditLogs.
     */
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuditLogs to update
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to update.
     */
    limit?: number
  }

  /**
   * AuditLog upsert
   */
  export type AuditLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The filter to search for the AuditLog to update in case it exists.
     */
    where: AuditLogWhereUniqueInput
    /**
     * In case the AuditLog found by the `where` argument doesn't exist, create a new AuditLog with this data.
     */
    create: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
    /**
     * In case the AuditLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
  }

  /**
   * AuditLog delete
   */
  export type AuditLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Filter which AuditLog to delete.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog deleteMany
   */
  export type AuditLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLogs to delete
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to delete.
     */
    limit?: number
  }

  /**
   * AuditLog without action
   */
  export type AuditLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
  }


  /**
   * Model KpiDashboard
   */

  export type AggregateKpiDashboard = {
    _count: KpiDashboardCountAggregateOutputType | null
    _avg: KpiDashboardAvgAggregateOutputType | null
    _sum: KpiDashboardSumAggregateOutputType | null
    _min: KpiDashboardMinAggregateOutputType | null
    _max: KpiDashboardMaxAggregateOutputType | null
  }

  export type KpiDashboardAvgAggregateOutputType = {
    id: number | null
    createdById: number | null
  }

  export type KpiDashboardSumAggregateOutputType = {
    id: number | null
    createdById: number | null
  }

  export type KpiDashboardMinAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    config: string | null
    isDefault: boolean | null
    isActive: boolean | null
    createdById: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type KpiDashboardMaxAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    config: string | null
    isDefault: boolean | null
    isActive: boolean | null
    createdById: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type KpiDashboardCountAggregateOutputType = {
    id: number
    name: number
    description: number
    config: number
    isDefault: number
    isActive: number
    createdById: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type KpiDashboardAvgAggregateInputType = {
    id?: true
    createdById?: true
  }

  export type KpiDashboardSumAggregateInputType = {
    id?: true
    createdById?: true
  }

  export type KpiDashboardMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    config?: true
    isDefault?: true
    isActive?: true
    createdById?: true
    createdAt?: true
    updatedAt?: true
  }

  export type KpiDashboardMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    config?: true
    isDefault?: true
    isActive?: true
    createdById?: true
    createdAt?: true
    updatedAt?: true
  }

  export type KpiDashboardCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    config?: true
    isDefault?: true
    isActive?: true
    createdById?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type KpiDashboardAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which KpiDashboard to aggregate.
     */
    where?: KpiDashboardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KpiDashboards to fetch.
     */
    orderBy?: KpiDashboardOrderByWithRelationInput | KpiDashboardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: KpiDashboardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KpiDashboards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KpiDashboards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned KpiDashboards
    **/
    _count?: true | KpiDashboardCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: KpiDashboardAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: KpiDashboardSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: KpiDashboardMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: KpiDashboardMaxAggregateInputType
  }

  export type GetKpiDashboardAggregateType<T extends KpiDashboardAggregateArgs> = {
        [P in keyof T & keyof AggregateKpiDashboard]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateKpiDashboard[P]>
      : GetScalarType<T[P], AggregateKpiDashboard[P]>
  }




  export type KpiDashboardGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: KpiDashboardWhereInput
    orderBy?: KpiDashboardOrderByWithAggregationInput | KpiDashboardOrderByWithAggregationInput[]
    by: KpiDashboardScalarFieldEnum[] | KpiDashboardScalarFieldEnum
    having?: KpiDashboardScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: KpiDashboardCountAggregateInputType | true
    _avg?: KpiDashboardAvgAggregateInputType
    _sum?: KpiDashboardSumAggregateInputType
    _min?: KpiDashboardMinAggregateInputType
    _max?: KpiDashboardMaxAggregateInputType
  }

  export type KpiDashboardGroupByOutputType = {
    id: number
    name: string
    description: string | null
    config: string | null
    isDefault: boolean
    isActive: boolean
    createdById: number | null
    createdAt: Date
    updatedAt: Date
    _count: KpiDashboardCountAggregateOutputType | null
    _avg: KpiDashboardAvgAggregateOutputType | null
    _sum: KpiDashboardSumAggregateOutputType | null
    _min: KpiDashboardMinAggregateOutputType | null
    _max: KpiDashboardMaxAggregateOutputType | null
  }

  type GetKpiDashboardGroupByPayload<T extends KpiDashboardGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<KpiDashboardGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof KpiDashboardGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], KpiDashboardGroupByOutputType[P]>
            : GetScalarType<T[P], KpiDashboardGroupByOutputType[P]>
        }
      >
    >


  export type KpiDashboardSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    config?: boolean
    isDefault?: boolean
    isActive?: boolean
    createdById?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["kpiDashboard"]>

  export type KpiDashboardSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    config?: boolean
    isDefault?: boolean
    isActive?: boolean
    createdById?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["kpiDashboard"]>

  export type KpiDashboardSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    config?: boolean
    isDefault?: boolean
    isActive?: boolean
    createdById?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["kpiDashboard"]>

  export type KpiDashboardSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    config?: boolean
    isDefault?: boolean
    isActive?: boolean
    createdById?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type KpiDashboardOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "config" | "isDefault" | "isActive" | "createdById" | "createdAt" | "updatedAt", ExtArgs["result"]["kpiDashboard"]>

  export type $KpiDashboardPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "KpiDashboard"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      description: string | null
      config: string | null
      isDefault: boolean
      isActive: boolean
      createdById: number | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["kpiDashboard"]>
    composites: {}
  }

  type KpiDashboardGetPayload<S extends boolean | null | undefined | KpiDashboardDefaultArgs> = $Result.GetResult<Prisma.$KpiDashboardPayload, S>

  type KpiDashboardCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<KpiDashboardFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: KpiDashboardCountAggregateInputType | true
    }

  export interface KpiDashboardDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['KpiDashboard'], meta: { name: 'KpiDashboard' } }
    /**
     * Find zero or one KpiDashboard that matches the filter.
     * @param {KpiDashboardFindUniqueArgs} args - Arguments to find a KpiDashboard
     * @example
     * // Get one KpiDashboard
     * const kpiDashboard = await prisma.kpiDashboard.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends KpiDashboardFindUniqueArgs>(args: SelectSubset<T, KpiDashboardFindUniqueArgs<ExtArgs>>): Prisma__KpiDashboardClient<$Result.GetResult<Prisma.$KpiDashboardPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one KpiDashboard that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {KpiDashboardFindUniqueOrThrowArgs} args - Arguments to find a KpiDashboard
     * @example
     * // Get one KpiDashboard
     * const kpiDashboard = await prisma.kpiDashboard.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends KpiDashboardFindUniqueOrThrowArgs>(args: SelectSubset<T, KpiDashboardFindUniqueOrThrowArgs<ExtArgs>>): Prisma__KpiDashboardClient<$Result.GetResult<Prisma.$KpiDashboardPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first KpiDashboard that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiDashboardFindFirstArgs} args - Arguments to find a KpiDashboard
     * @example
     * // Get one KpiDashboard
     * const kpiDashboard = await prisma.kpiDashboard.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends KpiDashboardFindFirstArgs>(args?: SelectSubset<T, KpiDashboardFindFirstArgs<ExtArgs>>): Prisma__KpiDashboardClient<$Result.GetResult<Prisma.$KpiDashboardPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first KpiDashboard that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiDashboardFindFirstOrThrowArgs} args - Arguments to find a KpiDashboard
     * @example
     * // Get one KpiDashboard
     * const kpiDashboard = await prisma.kpiDashboard.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends KpiDashboardFindFirstOrThrowArgs>(args?: SelectSubset<T, KpiDashboardFindFirstOrThrowArgs<ExtArgs>>): Prisma__KpiDashboardClient<$Result.GetResult<Prisma.$KpiDashboardPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more KpiDashboards that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiDashboardFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all KpiDashboards
     * const kpiDashboards = await prisma.kpiDashboard.findMany()
     * 
     * // Get first 10 KpiDashboards
     * const kpiDashboards = await prisma.kpiDashboard.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const kpiDashboardWithIdOnly = await prisma.kpiDashboard.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends KpiDashboardFindManyArgs>(args?: SelectSubset<T, KpiDashboardFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiDashboardPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a KpiDashboard.
     * @param {KpiDashboardCreateArgs} args - Arguments to create a KpiDashboard.
     * @example
     * // Create one KpiDashboard
     * const KpiDashboard = await prisma.kpiDashboard.create({
     *   data: {
     *     // ... data to create a KpiDashboard
     *   }
     * })
     * 
     */
    create<T extends KpiDashboardCreateArgs>(args: SelectSubset<T, KpiDashboardCreateArgs<ExtArgs>>): Prisma__KpiDashboardClient<$Result.GetResult<Prisma.$KpiDashboardPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many KpiDashboards.
     * @param {KpiDashboardCreateManyArgs} args - Arguments to create many KpiDashboards.
     * @example
     * // Create many KpiDashboards
     * const kpiDashboard = await prisma.kpiDashboard.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends KpiDashboardCreateManyArgs>(args?: SelectSubset<T, KpiDashboardCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many KpiDashboards and returns the data saved in the database.
     * @param {KpiDashboardCreateManyAndReturnArgs} args - Arguments to create many KpiDashboards.
     * @example
     * // Create many KpiDashboards
     * const kpiDashboard = await prisma.kpiDashboard.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many KpiDashboards and only return the `id`
     * const kpiDashboardWithIdOnly = await prisma.kpiDashboard.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends KpiDashboardCreateManyAndReturnArgs>(args?: SelectSubset<T, KpiDashboardCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiDashboardPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a KpiDashboard.
     * @param {KpiDashboardDeleteArgs} args - Arguments to delete one KpiDashboard.
     * @example
     * // Delete one KpiDashboard
     * const KpiDashboard = await prisma.kpiDashboard.delete({
     *   where: {
     *     // ... filter to delete one KpiDashboard
     *   }
     * })
     * 
     */
    delete<T extends KpiDashboardDeleteArgs>(args: SelectSubset<T, KpiDashboardDeleteArgs<ExtArgs>>): Prisma__KpiDashboardClient<$Result.GetResult<Prisma.$KpiDashboardPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one KpiDashboard.
     * @param {KpiDashboardUpdateArgs} args - Arguments to update one KpiDashboard.
     * @example
     * // Update one KpiDashboard
     * const kpiDashboard = await prisma.kpiDashboard.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends KpiDashboardUpdateArgs>(args: SelectSubset<T, KpiDashboardUpdateArgs<ExtArgs>>): Prisma__KpiDashboardClient<$Result.GetResult<Prisma.$KpiDashboardPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more KpiDashboards.
     * @param {KpiDashboardDeleteManyArgs} args - Arguments to filter KpiDashboards to delete.
     * @example
     * // Delete a few KpiDashboards
     * const { count } = await prisma.kpiDashboard.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends KpiDashboardDeleteManyArgs>(args?: SelectSubset<T, KpiDashboardDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more KpiDashboards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiDashboardUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many KpiDashboards
     * const kpiDashboard = await prisma.kpiDashboard.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends KpiDashboardUpdateManyArgs>(args: SelectSubset<T, KpiDashboardUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more KpiDashboards and returns the data updated in the database.
     * @param {KpiDashboardUpdateManyAndReturnArgs} args - Arguments to update many KpiDashboards.
     * @example
     * // Update many KpiDashboards
     * const kpiDashboard = await prisma.kpiDashboard.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more KpiDashboards and only return the `id`
     * const kpiDashboardWithIdOnly = await prisma.kpiDashboard.updateManyAndReturn({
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
    updateManyAndReturn<T extends KpiDashboardUpdateManyAndReturnArgs>(args: SelectSubset<T, KpiDashboardUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$KpiDashboardPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one KpiDashboard.
     * @param {KpiDashboardUpsertArgs} args - Arguments to update or create a KpiDashboard.
     * @example
     * // Update or create a KpiDashboard
     * const kpiDashboard = await prisma.kpiDashboard.upsert({
     *   create: {
     *     // ... data to create a KpiDashboard
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the KpiDashboard we want to update
     *   }
     * })
     */
    upsert<T extends KpiDashboardUpsertArgs>(args: SelectSubset<T, KpiDashboardUpsertArgs<ExtArgs>>): Prisma__KpiDashboardClient<$Result.GetResult<Prisma.$KpiDashboardPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of KpiDashboards.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiDashboardCountArgs} args - Arguments to filter KpiDashboards to count.
     * @example
     * // Count the number of KpiDashboards
     * const count = await prisma.kpiDashboard.count({
     *   where: {
     *     // ... the filter for the KpiDashboards we want to count
     *   }
     * })
    **/
    count<T extends KpiDashboardCountArgs>(
      args?: Subset<T, KpiDashboardCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], KpiDashboardCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a KpiDashboard.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiDashboardAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends KpiDashboardAggregateArgs>(args: Subset<T, KpiDashboardAggregateArgs>): Prisma.PrismaPromise<GetKpiDashboardAggregateType<T>>

    /**
     * Group by KpiDashboard.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {KpiDashboardGroupByArgs} args - Group by arguments.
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
      T extends KpiDashboardGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: KpiDashboardGroupByArgs['orderBy'] }
        : { orderBy?: KpiDashboardGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, KpiDashboardGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetKpiDashboardGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the KpiDashboard model
   */
  readonly fields: KpiDashboardFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for KpiDashboard.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__KpiDashboardClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
   * Fields of the KpiDashboard model
   */
  interface KpiDashboardFieldRefs {
    readonly id: FieldRef<"KpiDashboard", 'Int'>
    readonly name: FieldRef<"KpiDashboard", 'String'>
    readonly description: FieldRef<"KpiDashboard", 'String'>
    readonly config: FieldRef<"KpiDashboard", 'String'>
    readonly isDefault: FieldRef<"KpiDashboard", 'Boolean'>
    readonly isActive: FieldRef<"KpiDashboard", 'Boolean'>
    readonly createdById: FieldRef<"KpiDashboard", 'Int'>
    readonly createdAt: FieldRef<"KpiDashboard", 'DateTime'>
    readonly updatedAt: FieldRef<"KpiDashboard", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * KpiDashboard findUnique
   */
  export type KpiDashboardFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiDashboard
     */
    select?: KpiDashboardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiDashboard
     */
    omit?: KpiDashboardOmit<ExtArgs> | null
    /**
     * Filter, which KpiDashboard to fetch.
     */
    where: KpiDashboardWhereUniqueInput
  }

  /**
   * KpiDashboard findUniqueOrThrow
   */
  export type KpiDashboardFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiDashboard
     */
    select?: KpiDashboardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiDashboard
     */
    omit?: KpiDashboardOmit<ExtArgs> | null
    /**
     * Filter, which KpiDashboard to fetch.
     */
    where: KpiDashboardWhereUniqueInput
  }

  /**
   * KpiDashboard findFirst
   */
  export type KpiDashboardFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiDashboard
     */
    select?: KpiDashboardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiDashboard
     */
    omit?: KpiDashboardOmit<ExtArgs> | null
    /**
     * Filter, which KpiDashboard to fetch.
     */
    where?: KpiDashboardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KpiDashboards to fetch.
     */
    orderBy?: KpiDashboardOrderByWithRelationInput | KpiDashboardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for KpiDashboards.
     */
    cursor?: KpiDashboardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KpiDashboards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KpiDashboards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KpiDashboards.
     */
    distinct?: KpiDashboardScalarFieldEnum | KpiDashboardScalarFieldEnum[]
  }

  /**
   * KpiDashboard findFirstOrThrow
   */
  export type KpiDashboardFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiDashboard
     */
    select?: KpiDashboardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiDashboard
     */
    omit?: KpiDashboardOmit<ExtArgs> | null
    /**
     * Filter, which KpiDashboard to fetch.
     */
    where?: KpiDashboardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KpiDashboards to fetch.
     */
    orderBy?: KpiDashboardOrderByWithRelationInput | KpiDashboardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for KpiDashboards.
     */
    cursor?: KpiDashboardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KpiDashboards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KpiDashboards.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of KpiDashboards.
     */
    distinct?: KpiDashboardScalarFieldEnum | KpiDashboardScalarFieldEnum[]
  }

  /**
   * KpiDashboard findMany
   */
  export type KpiDashboardFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiDashboard
     */
    select?: KpiDashboardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiDashboard
     */
    omit?: KpiDashboardOmit<ExtArgs> | null
    /**
     * Filter, which KpiDashboards to fetch.
     */
    where?: KpiDashboardWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of KpiDashboards to fetch.
     */
    orderBy?: KpiDashboardOrderByWithRelationInput | KpiDashboardOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing KpiDashboards.
     */
    cursor?: KpiDashboardWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` KpiDashboards from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` KpiDashboards.
     */
    skip?: number
    distinct?: KpiDashboardScalarFieldEnum | KpiDashboardScalarFieldEnum[]
  }

  /**
   * KpiDashboard create
   */
  export type KpiDashboardCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiDashboard
     */
    select?: KpiDashboardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiDashboard
     */
    omit?: KpiDashboardOmit<ExtArgs> | null
    /**
     * The data needed to create a KpiDashboard.
     */
    data: XOR<KpiDashboardCreateInput, KpiDashboardUncheckedCreateInput>
  }

  /**
   * KpiDashboard createMany
   */
  export type KpiDashboardCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many KpiDashboards.
     */
    data: KpiDashboardCreateManyInput | KpiDashboardCreateManyInput[]
  }

  /**
   * KpiDashboard createManyAndReturn
   */
  export type KpiDashboardCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiDashboard
     */
    select?: KpiDashboardSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the KpiDashboard
     */
    omit?: KpiDashboardOmit<ExtArgs> | null
    /**
     * The data used to create many KpiDashboards.
     */
    data: KpiDashboardCreateManyInput | KpiDashboardCreateManyInput[]
  }

  /**
   * KpiDashboard update
   */
  export type KpiDashboardUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiDashboard
     */
    select?: KpiDashboardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiDashboard
     */
    omit?: KpiDashboardOmit<ExtArgs> | null
    /**
     * The data needed to update a KpiDashboard.
     */
    data: XOR<KpiDashboardUpdateInput, KpiDashboardUncheckedUpdateInput>
    /**
     * Choose, which KpiDashboard to update.
     */
    where: KpiDashboardWhereUniqueInput
  }

  /**
   * KpiDashboard updateMany
   */
  export type KpiDashboardUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update KpiDashboards.
     */
    data: XOR<KpiDashboardUpdateManyMutationInput, KpiDashboardUncheckedUpdateManyInput>
    /**
     * Filter which KpiDashboards to update
     */
    where?: KpiDashboardWhereInput
    /**
     * Limit how many KpiDashboards to update.
     */
    limit?: number
  }

  /**
   * KpiDashboard updateManyAndReturn
   */
  export type KpiDashboardUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiDashboard
     */
    select?: KpiDashboardSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the KpiDashboard
     */
    omit?: KpiDashboardOmit<ExtArgs> | null
    /**
     * The data used to update KpiDashboards.
     */
    data: XOR<KpiDashboardUpdateManyMutationInput, KpiDashboardUncheckedUpdateManyInput>
    /**
     * Filter which KpiDashboards to update
     */
    where?: KpiDashboardWhereInput
    /**
     * Limit how many KpiDashboards to update.
     */
    limit?: number
  }

  /**
   * KpiDashboard upsert
   */
  export type KpiDashboardUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiDashboard
     */
    select?: KpiDashboardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiDashboard
     */
    omit?: KpiDashboardOmit<ExtArgs> | null
    /**
     * The filter to search for the KpiDashboard to update in case it exists.
     */
    where: KpiDashboardWhereUniqueInput
    /**
     * In case the KpiDashboard found by the `where` argument doesn't exist, create a new KpiDashboard with this data.
     */
    create: XOR<KpiDashboardCreateInput, KpiDashboardUncheckedCreateInput>
    /**
     * In case the KpiDashboard was found with the provided `where` argument, update it with this data.
     */
    update: XOR<KpiDashboardUpdateInput, KpiDashboardUncheckedUpdateInput>
  }

  /**
   * KpiDashboard delete
   */
  export type KpiDashboardDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiDashboard
     */
    select?: KpiDashboardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiDashboard
     */
    omit?: KpiDashboardOmit<ExtArgs> | null
    /**
     * Filter which KpiDashboard to delete.
     */
    where: KpiDashboardWhereUniqueInput
  }

  /**
   * KpiDashboard deleteMany
   */
  export type KpiDashboardDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which KpiDashboards to delete
     */
    where?: KpiDashboardWhereInput
    /**
     * Limit how many KpiDashboards to delete.
     */
    limit?: number
  }

  /**
   * KpiDashboard without action
   */
  export type KpiDashboardDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the KpiDashboard
     */
    select?: KpiDashboardSelect<ExtArgs> | null
    /**
     * Omit specific fields from the KpiDashboard
     */
    omit?: KpiDashboardOmit<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const HospitalScalarFieldEnum: {
    id: 'id',
    code: 'code',
    name: 'name',
    nameEn: 'nameEn',
    address: 'address',
    phone: 'phone',
    email: 'email',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type HospitalScalarFieldEnum = (typeof HospitalScalarFieldEnum)[keyof typeof HospitalScalarFieldEnum]


  export const DepartmentScalarFieldEnum: {
    id: 'id',
    code: 'code',
    name: 'name',
    nameEn: 'nameEn',
    description: 'description',
    hospitalId: 'hospitalId',
    parentId: 'parentId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type DepartmentScalarFieldEnum = (typeof DepartmentScalarFieldEnum)[keyof typeof DepartmentScalarFieldEnum]


  export const KpiCategoryScalarFieldEnum: {
    id: 'id',
    code: 'code',
    name: 'name',
    nameEn: 'nameEn',
    description: 'description',
    sortOrder: 'sortOrder',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type KpiCategoryScalarFieldEnum = (typeof KpiCategoryScalarFieldEnum)[keyof typeof KpiCategoryScalarFieldEnum]


  export const KpiScalarFieldEnum: {
    id: 'id',
    code: 'code',
    name: 'name',
    nameEn: 'nameEn',
    description: 'description',
    formula: 'formula',
    unit: 'unit',
    dataType: 'dataType',
    frequency: 'frequency',
    targetDirection: 'targetDirection',
    minValue: 'minValue',
    maxValue: 'maxValue',
    categoryId: 'categoryId',
    departmentId: 'departmentId',
    isActive: 'isActive',
    sortOrder: 'sortOrder',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type KpiScalarFieldEnum = (typeof KpiScalarFieldEnum)[keyof typeof KpiScalarFieldEnum]


  export const KpiTargetScalarFieldEnum: {
    id: 'id',
    kpiId: 'kpiId',
    fiscalYear: 'fiscalYear',
    targetValue: 'targetValue',
    minValue: 'minValue',
    maxValue: 'maxValue',
    greenValue: 'greenValue',
    yellowValue: 'yellowValue',
    redValue: 'redValue',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type KpiTargetScalarFieldEnum = (typeof KpiTargetScalarFieldEnum)[keyof typeof KpiTargetScalarFieldEnum]


  export const KpiResultScalarFieldEnum: {
    id: 'id',
    kpiId: 'kpiId',
    departmentId: 'departmentId',
    fiscalYear: 'fiscalYear',
    month: 'month',
    quarter: 'quarter',
    numerator: 'numerator',
    denominator: 'denominator',
    actualValue: 'actualValue',
    status: 'status',
    remarks: 'remarks',
    submittedAt: 'submittedAt',
    submittedById: 'submittedById',
    approvedAt: 'approvedAt',
    approvedById: 'approvedById',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type KpiResultScalarFieldEnum = (typeof KpiResultScalarFieldEnum)[keyof typeof KpiResultScalarFieldEnum]


  export const RoleScalarFieldEnum: {
    id: 'id',
    code: 'code',
    name: 'name',
    description: 'description',
    permissions: 'permissions',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RoleScalarFieldEnum = (typeof RoleScalarFieldEnum)[keyof typeof RoleScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    employeeId: 'employeeId',
    email: 'email',
    password: 'password',
    firstName: 'firstName',
    lastName: 'lastName',
    phone: 'phone',
    position: 'position',
    hospitalId: 'hospitalId',
    departmentId: 'departmentId',
    roleId: 'roleId',
    isActive: 'isActive',
    lastLoginAt: 'lastLoginAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const AuditLogScalarFieldEnum: {
    id: 'id',
    tableName: 'tableName',
    recordId: 'recordId',
    action: 'action',
    oldValues: 'oldValues',
    newValues: 'newValues',
    userId: 'userId',
    ipAddress: 'ipAddress',
    userAgent: 'userAgent',
    createdAt: 'createdAt'
  };

  export type AuditLogScalarFieldEnum = (typeof AuditLogScalarFieldEnum)[keyof typeof AuditLogScalarFieldEnum]


  export const KpiDashboardScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    config: 'config',
    isDefault: 'isDefault',
    isActive: 'isActive',
    createdById: 'createdById',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type KpiDashboardScalarFieldEnum = (typeof KpiDashboardScalarFieldEnum)[keyof typeof KpiDashboardScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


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
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type HospitalWhereInput = {
    AND?: HospitalWhereInput | HospitalWhereInput[]
    OR?: HospitalWhereInput[]
    NOT?: HospitalWhereInput | HospitalWhereInput[]
    id?: IntFilter<"Hospital"> | number
    code?: StringFilter<"Hospital"> | string
    name?: StringFilter<"Hospital"> | string
    nameEn?: StringNullableFilter<"Hospital"> | string | null
    address?: StringNullableFilter<"Hospital"> | string | null
    phone?: StringNullableFilter<"Hospital"> | string | null
    email?: StringNullableFilter<"Hospital"> | string | null
    createdAt?: DateTimeFilter<"Hospital"> | Date | string
    updatedAt?: DateTimeFilter<"Hospital"> | Date | string
    departments?: DepartmentListRelationFilter
    users?: UserListRelationFilter
  }

  export type HospitalOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    departments?: DepartmentOrderByRelationAggregateInput
    users?: UserOrderByRelationAggregateInput
  }

  export type HospitalWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    code?: string
    AND?: HospitalWhereInput | HospitalWhereInput[]
    OR?: HospitalWhereInput[]
    NOT?: HospitalWhereInput | HospitalWhereInput[]
    name?: StringFilter<"Hospital"> | string
    nameEn?: StringNullableFilter<"Hospital"> | string | null
    address?: StringNullableFilter<"Hospital"> | string | null
    phone?: StringNullableFilter<"Hospital"> | string | null
    email?: StringNullableFilter<"Hospital"> | string | null
    createdAt?: DateTimeFilter<"Hospital"> | Date | string
    updatedAt?: DateTimeFilter<"Hospital"> | Date | string
    departments?: DepartmentListRelationFilter
    users?: UserListRelationFilter
  }, "id" | "code">

  export type HospitalOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: HospitalCountOrderByAggregateInput
    _avg?: HospitalAvgOrderByAggregateInput
    _max?: HospitalMaxOrderByAggregateInput
    _min?: HospitalMinOrderByAggregateInput
    _sum?: HospitalSumOrderByAggregateInput
  }

  export type HospitalScalarWhereWithAggregatesInput = {
    AND?: HospitalScalarWhereWithAggregatesInput | HospitalScalarWhereWithAggregatesInput[]
    OR?: HospitalScalarWhereWithAggregatesInput[]
    NOT?: HospitalScalarWhereWithAggregatesInput | HospitalScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Hospital"> | number
    code?: StringWithAggregatesFilter<"Hospital"> | string
    name?: StringWithAggregatesFilter<"Hospital"> | string
    nameEn?: StringNullableWithAggregatesFilter<"Hospital"> | string | null
    address?: StringNullableWithAggregatesFilter<"Hospital"> | string | null
    phone?: StringNullableWithAggregatesFilter<"Hospital"> | string | null
    email?: StringNullableWithAggregatesFilter<"Hospital"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Hospital"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Hospital"> | Date | string
  }

  export type DepartmentWhereInput = {
    AND?: DepartmentWhereInput | DepartmentWhereInput[]
    OR?: DepartmentWhereInput[]
    NOT?: DepartmentWhereInput | DepartmentWhereInput[]
    id?: IntFilter<"Department"> | number
    code?: StringFilter<"Department"> | string
    name?: StringFilter<"Department"> | string
    nameEn?: StringNullableFilter<"Department"> | string | null
    description?: StringNullableFilter<"Department"> | string | null
    hospitalId?: IntFilter<"Department"> | number
    parentId?: IntNullableFilter<"Department"> | number | null
    createdAt?: DateTimeFilter<"Department"> | Date | string
    updatedAt?: DateTimeFilter<"Department"> | Date | string
    hospital?: XOR<HospitalScalarRelationFilter, HospitalWhereInput>
    parent?: XOR<DepartmentNullableScalarRelationFilter, DepartmentWhereInput> | null
    children?: DepartmentListRelationFilter
    kpis?: KpiListRelationFilter
    users?: UserListRelationFilter
    kpiResults?: KpiResultListRelationFilter
  }

  export type DepartmentOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    hospitalId?: SortOrder
    parentId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    hospital?: HospitalOrderByWithRelationInput
    parent?: DepartmentOrderByWithRelationInput
    children?: DepartmentOrderByRelationAggregateInput
    kpis?: KpiOrderByRelationAggregateInput
    users?: UserOrderByRelationAggregateInput
    kpiResults?: KpiResultOrderByRelationAggregateInput
  }

  export type DepartmentWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    hospitalId_code?: DepartmentHospitalIdCodeCompoundUniqueInput
    AND?: DepartmentWhereInput | DepartmentWhereInput[]
    OR?: DepartmentWhereInput[]
    NOT?: DepartmentWhereInput | DepartmentWhereInput[]
    code?: StringFilter<"Department"> | string
    name?: StringFilter<"Department"> | string
    nameEn?: StringNullableFilter<"Department"> | string | null
    description?: StringNullableFilter<"Department"> | string | null
    hospitalId?: IntFilter<"Department"> | number
    parentId?: IntNullableFilter<"Department"> | number | null
    createdAt?: DateTimeFilter<"Department"> | Date | string
    updatedAt?: DateTimeFilter<"Department"> | Date | string
    hospital?: XOR<HospitalScalarRelationFilter, HospitalWhereInput>
    parent?: XOR<DepartmentNullableScalarRelationFilter, DepartmentWhereInput> | null
    children?: DepartmentListRelationFilter
    kpis?: KpiListRelationFilter
    users?: UserListRelationFilter
    kpiResults?: KpiResultListRelationFilter
  }, "id" | "hospitalId_code">

  export type DepartmentOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    hospitalId?: SortOrder
    parentId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: DepartmentCountOrderByAggregateInput
    _avg?: DepartmentAvgOrderByAggregateInput
    _max?: DepartmentMaxOrderByAggregateInput
    _min?: DepartmentMinOrderByAggregateInput
    _sum?: DepartmentSumOrderByAggregateInput
  }

  export type DepartmentScalarWhereWithAggregatesInput = {
    AND?: DepartmentScalarWhereWithAggregatesInput | DepartmentScalarWhereWithAggregatesInput[]
    OR?: DepartmentScalarWhereWithAggregatesInput[]
    NOT?: DepartmentScalarWhereWithAggregatesInput | DepartmentScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Department"> | number
    code?: StringWithAggregatesFilter<"Department"> | string
    name?: StringWithAggregatesFilter<"Department"> | string
    nameEn?: StringNullableWithAggregatesFilter<"Department"> | string | null
    description?: StringNullableWithAggregatesFilter<"Department"> | string | null
    hospitalId?: IntWithAggregatesFilter<"Department"> | number
    parentId?: IntNullableWithAggregatesFilter<"Department"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"Department"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Department"> | Date | string
  }

  export type KpiCategoryWhereInput = {
    AND?: KpiCategoryWhereInput | KpiCategoryWhereInput[]
    OR?: KpiCategoryWhereInput[]
    NOT?: KpiCategoryWhereInput | KpiCategoryWhereInput[]
    id?: IntFilter<"KpiCategory"> | number
    code?: StringFilter<"KpiCategory"> | string
    name?: StringFilter<"KpiCategory"> | string
    nameEn?: StringNullableFilter<"KpiCategory"> | string | null
    description?: StringNullableFilter<"KpiCategory"> | string | null
    sortOrder?: IntFilter<"KpiCategory"> | number
    isActive?: BoolFilter<"KpiCategory"> | boolean
    createdAt?: DateTimeFilter<"KpiCategory"> | Date | string
    updatedAt?: DateTimeFilter<"KpiCategory"> | Date | string
    kpis?: KpiListRelationFilter
  }

  export type KpiCategoryOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    sortOrder?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    kpis?: KpiOrderByRelationAggregateInput
  }

  export type KpiCategoryWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    code?: string
    AND?: KpiCategoryWhereInput | KpiCategoryWhereInput[]
    OR?: KpiCategoryWhereInput[]
    NOT?: KpiCategoryWhereInput | KpiCategoryWhereInput[]
    name?: StringFilter<"KpiCategory"> | string
    nameEn?: StringNullableFilter<"KpiCategory"> | string | null
    description?: StringNullableFilter<"KpiCategory"> | string | null
    sortOrder?: IntFilter<"KpiCategory"> | number
    isActive?: BoolFilter<"KpiCategory"> | boolean
    createdAt?: DateTimeFilter<"KpiCategory"> | Date | string
    updatedAt?: DateTimeFilter<"KpiCategory"> | Date | string
    kpis?: KpiListRelationFilter
  }, "id" | "code">

  export type KpiCategoryOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    sortOrder?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: KpiCategoryCountOrderByAggregateInput
    _avg?: KpiCategoryAvgOrderByAggregateInput
    _max?: KpiCategoryMaxOrderByAggregateInput
    _min?: KpiCategoryMinOrderByAggregateInput
    _sum?: KpiCategorySumOrderByAggregateInput
  }

  export type KpiCategoryScalarWhereWithAggregatesInput = {
    AND?: KpiCategoryScalarWhereWithAggregatesInput | KpiCategoryScalarWhereWithAggregatesInput[]
    OR?: KpiCategoryScalarWhereWithAggregatesInput[]
    NOT?: KpiCategoryScalarWhereWithAggregatesInput | KpiCategoryScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"KpiCategory"> | number
    code?: StringWithAggregatesFilter<"KpiCategory"> | string
    name?: StringWithAggregatesFilter<"KpiCategory"> | string
    nameEn?: StringNullableWithAggregatesFilter<"KpiCategory"> | string | null
    description?: StringNullableWithAggregatesFilter<"KpiCategory"> | string | null
    sortOrder?: IntWithAggregatesFilter<"KpiCategory"> | number
    isActive?: BoolWithAggregatesFilter<"KpiCategory"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"KpiCategory"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"KpiCategory"> | Date | string
  }

  export type KpiWhereInput = {
    AND?: KpiWhereInput | KpiWhereInput[]
    OR?: KpiWhereInput[]
    NOT?: KpiWhereInput | KpiWhereInput[]
    id?: IntFilter<"Kpi"> | number
    code?: StringFilter<"Kpi"> | string
    name?: StringFilter<"Kpi"> | string
    nameEn?: StringNullableFilter<"Kpi"> | string | null
    description?: StringNullableFilter<"Kpi"> | string | null
    formula?: StringNullableFilter<"Kpi"> | string | null
    unit?: StringNullableFilter<"Kpi"> | string | null
    dataType?: StringFilter<"Kpi"> | string
    frequency?: StringFilter<"Kpi"> | string
    targetDirection?: StringFilter<"Kpi"> | string
    minValue?: FloatNullableFilter<"Kpi"> | number | null
    maxValue?: FloatNullableFilter<"Kpi"> | number | null
    categoryId?: IntFilter<"Kpi"> | number
    departmentId?: IntNullableFilter<"Kpi"> | number | null
    isActive?: BoolFilter<"Kpi"> | boolean
    sortOrder?: IntFilter<"Kpi"> | number
    createdAt?: DateTimeFilter<"Kpi"> | Date | string
    updatedAt?: DateTimeFilter<"Kpi"> | Date | string
    category?: XOR<KpiCategoryScalarRelationFilter, KpiCategoryWhereInput>
    department?: XOR<DepartmentNullableScalarRelationFilter, DepartmentWhereInput> | null
    targets?: KpiTargetListRelationFilter
    results?: KpiResultListRelationFilter
  }

  export type KpiOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    formula?: SortOrderInput | SortOrder
    unit?: SortOrderInput | SortOrder
    dataType?: SortOrder
    frequency?: SortOrder
    targetDirection?: SortOrder
    minValue?: SortOrderInput | SortOrder
    maxValue?: SortOrderInput | SortOrder
    categoryId?: SortOrder
    departmentId?: SortOrderInput | SortOrder
    isActive?: SortOrder
    sortOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    category?: KpiCategoryOrderByWithRelationInput
    department?: DepartmentOrderByWithRelationInput
    targets?: KpiTargetOrderByRelationAggregateInput
    results?: KpiResultOrderByRelationAggregateInput
  }

  export type KpiWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    code?: string
    AND?: KpiWhereInput | KpiWhereInput[]
    OR?: KpiWhereInput[]
    NOT?: KpiWhereInput | KpiWhereInput[]
    name?: StringFilter<"Kpi"> | string
    nameEn?: StringNullableFilter<"Kpi"> | string | null
    description?: StringNullableFilter<"Kpi"> | string | null
    formula?: StringNullableFilter<"Kpi"> | string | null
    unit?: StringNullableFilter<"Kpi"> | string | null
    dataType?: StringFilter<"Kpi"> | string
    frequency?: StringFilter<"Kpi"> | string
    targetDirection?: StringFilter<"Kpi"> | string
    minValue?: FloatNullableFilter<"Kpi"> | number | null
    maxValue?: FloatNullableFilter<"Kpi"> | number | null
    categoryId?: IntFilter<"Kpi"> | number
    departmentId?: IntNullableFilter<"Kpi"> | number | null
    isActive?: BoolFilter<"Kpi"> | boolean
    sortOrder?: IntFilter<"Kpi"> | number
    createdAt?: DateTimeFilter<"Kpi"> | Date | string
    updatedAt?: DateTimeFilter<"Kpi"> | Date | string
    category?: XOR<KpiCategoryScalarRelationFilter, KpiCategoryWhereInput>
    department?: XOR<DepartmentNullableScalarRelationFilter, DepartmentWhereInput> | null
    targets?: KpiTargetListRelationFilter
    results?: KpiResultListRelationFilter
  }, "id" | "code">

  export type KpiOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    formula?: SortOrderInput | SortOrder
    unit?: SortOrderInput | SortOrder
    dataType?: SortOrder
    frequency?: SortOrder
    targetDirection?: SortOrder
    minValue?: SortOrderInput | SortOrder
    maxValue?: SortOrderInput | SortOrder
    categoryId?: SortOrder
    departmentId?: SortOrderInput | SortOrder
    isActive?: SortOrder
    sortOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: KpiCountOrderByAggregateInput
    _avg?: KpiAvgOrderByAggregateInput
    _max?: KpiMaxOrderByAggregateInput
    _min?: KpiMinOrderByAggregateInput
    _sum?: KpiSumOrderByAggregateInput
  }

  export type KpiScalarWhereWithAggregatesInput = {
    AND?: KpiScalarWhereWithAggregatesInput | KpiScalarWhereWithAggregatesInput[]
    OR?: KpiScalarWhereWithAggregatesInput[]
    NOT?: KpiScalarWhereWithAggregatesInput | KpiScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Kpi"> | number
    code?: StringWithAggregatesFilter<"Kpi"> | string
    name?: StringWithAggregatesFilter<"Kpi"> | string
    nameEn?: StringNullableWithAggregatesFilter<"Kpi"> | string | null
    description?: StringNullableWithAggregatesFilter<"Kpi"> | string | null
    formula?: StringNullableWithAggregatesFilter<"Kpi"> | string | null
    unit?: StringNullableWithAggregatesFilter<"Kpi"> | string | null
    dataType?: StringWithAggregatesFilter<"Kpi"> | string
    frequency?: StringWithAggregatesFilter<"Kpi"> | string
    targetDirection?: StringWithAggregatesFilter<"Kpi"> | string
    minValue?: FloatNullableWithAggregatesFilter<"Kpi"> | number | null
    maxValue?: FloatNullableWithAggregatesFilter<"Kpi"> | number | null
    categoryId?: IntWithAggregatesFilter<"Kpi"> | number
    departmentId?: IntNullableWithAggregatesFilter<"Kpi"> | number | null
    isActive?: BoolWithAggregatesFilter<"Kpi"> | boolean
    sortOrder?: IntWithAggregatesFilter<"Kpi"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Kpi"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Kpi"> | Date | string
  }

  export type KpiTargetWhereInput = {
    AND?: KpiTargetWhereInput | KpiTargetWhereInput[]
    OR?: KpiTargetWhereInput[]
    NOT?: KpiTargetWhereInput | KpiTargetWhereInput[]
    id?: IntFilter<"KpiTarget"> | number
    kpiId?: IntFilter<"KpiTarget"> | number
    fiscalYear?: IntFilter<"KpiTarget"> | number
    targetValue?: FloatFilter<"KpiTarget"> | number
    minValue?: FloatNullableFilter<"KpiTarget"> | number | null
    maxValue?: FloatNullableFilter<"KpiTarget"> | number | null
    greenValue?: FloatNullableFilter<"KpiTarget"> | number | null
    yellowValue?: FloatNullableFilter<"KpiTarget"> | number | null
    redValue?: FloatNullableFilter<"KpiTarget"> | number | null
    createdAt?: DateTimeFilter<"KpiTarget"> | Date | string
    updatedAt?: DateTimeFilter<"KpiTarget"> | Date | string
    kpi?: XOR<KpiScalarRelationFilter, KpiWhereInput>
  }

  export type KpiTargetOrderByWithRelationInput = {
    id?: SortOrder
    kpiId?: SortOrder
    fiscalYear?: SortOrder
    targetValue?: SortOrder
    minValue?: SortOrderInput | SortOrder
    maxValue?: SortOrderInput | SortOrder
    greenValue?: SortOrderInput | SortOrder
    yellowValue?: SortOrderInput | SortOrder
    redValue?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    kpi?: KpiOrderByWithRelationInput
  }

  export type KpiTargetWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    kpiId_fiscalYear?: KpiTargetKpiIdFiscalYearCompoundUniqueInput
    AND?: KpiTargetWhereInput | KpiTargetWhereInput[]
    OR?: KpiTargetWhereInput[]
    NOT?: KpiTargetWhereInput | KpiTargetWhereInput[]
    kpiId?: IntFilter<"KpiTarget"> | number
    fiscalYear?: IntFilter<"KpiTarget"> | number
    targetValue?: FloatFilter<"KpiTarget"> | number
    minValue?: FloatNullableFilter<"KpiTarget"> | number | null
    maxValue?: FloatNullableFilter<"KpiTarget"> | number | null
    greenValue?: FloatNullableFilter<"KpiTarget"> | number | null
    yellowValue?: FloatNullableFilter<"KpiTarget"> | number | null
    redValue?: FloatNullableFilter<"KpiTarget"> | number | null
    createdAt?: DateTimeFilter<"KpiTarget"> | Date | string
    updatedAt?: DateTimeFilter<"KpiTarget"> | Date | string
    kpi?: XOR<KpiScalarRelationFilter, KpiWhereInput>
  }, "id" | "kpiId_fiscalYear">

  export type KpiTargetOrderByWithAggregationInput = {
    id?: SortOrder
    kpiId?: SortOrder
    fiscalYear?: SortOrder
    targetValue?: SortOrder
    minValue?: SortOrderInput | SortOrder
    maxValue?: SortOrderInput | SortOrder
    greenValue?: SortOrderInput | SortOrder
    yellowValue?: SortOrderInput | SortOrder
    redValue?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: KpiTargetCountOrderByAggregateInput
    _avg?: KpiTargetAvgOrderByAggregateInput
    _max?: KpiTargetMaxOrderByAggregateInput
    _min?: KpiTargetMinOrderByAggregateInput
    _sum?: KpiTargetSumOrderByAggregateInput
  }

  export type KpiTargetScalarWhereWithAggregatesInput = {
    AND?: KpiTargetScalarWhereWithAggregatesInput | KpiTargetScalarWhereWithAggregatesInput[]
    OR?: KpiTargetScalarWhereWithAggregatesInput[]
    NOT?: KpiTargetScalarWhereWithAggregatesInput | KpiTargetScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"KpiTarget"> | number
    kpiId?: IntWithAggregatesFilter<"KpiTarget"> | number
    fiscalYear?: IntWithAggregatesFilter<"KpiTarget"> | number
    targetValue?: FloatWithAggregatesFilter<"KpiTarget"> | number
    minValue?: FloatNullableWithAggregatesFilter<"KpiTarget"> | number | null
    maxValue?: FloatNullableWithAggregatesFilter<"KpiTarget"> | number | null
    greenValue?: FloatNullableWithAggregatesFilter<"KpiTarget"> | number | null
    yellowValue?: FloatNullableWithAggregatesFilter<"KpiTarget"> | number | null
    redValue?: FloatNullableWithAggregatesFilter<"KpiTarget"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"KpiTarget"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"KpiTarget"> | Date | string
  }

  export type KpiResultWhereInput = {
    AND?: KpiResultWhereInput | KpiResultWhereInput[]
    OR?: KpiResultWhereInput[]
    NOT?: KpiResultWhereInput | KpiResultWhereInput[]
    id?: IntFilter<"KpiResult"> | number
    kpiId?: IntFilter<"KpiResult"> | number
    departmentId?: IntFilter<"KpiResult"> | number
    fiscalYear?: IntFilter<"KpiResult"> | number
    month?: IntNullableFilter<"KpiResult"> | number | null
    quarter?: IntNullableFilter<"KpiResult"> | number | null
    numerator?: FloatNullableFilter<"KpiResult"> | number | null
    denominator?: FloatNullableFilter<"KpiResult"> | number | null
    actualValue?: FloatFilter<"KpiResult"> | number
    status?: StringFilter<"KpiResult"> | string
    remarks?: StringNullableFilter<"KpiResult"> | string | null
    submittedAt?: DateTimeNullableFilter<"KpiResult"> | Date | string | null
    submittedById?: IntNullableFilter<"KpiResult"> | number | null
    approvedAt?: DateTimeNullableFilter<"KpiResult"> | Date | string | null
    approvedById?: IntNullableFilter<"KpiResult"> | number | null
    createdAt?: DateTimeFilter<"KpiResult"> | Date | string
    updatedAt?: DateTimeFilter<"KpiResult"> | Date | string
    kpi?: XOR<KpiScalarRelationFilter, KpiWhereInput>
    department?: XOR<DepartmentScalarRelationFilter, DepartmentWhereInput>
    submittedBy?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    approvedBy?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
  }

  export type KpiResultOrderByWithRelationInput = {
    id?: SortOrder
    kpiId?: SortOrder
    departmentId?: SortOrder
    fiscalYear?: SortOrder
    month?: SortOrderInput | SortOrder
    quarter?: SortOrderInput | SortOrder
    numerator?: SortOrderInput | SortOrder
    denominator?: SortOrderInput | SortOrder
    actualValue?: SortOrder
    status?: SortOrder
    remarks?: SortOrderInput | SortOrder
    submittedAt?: SortOrderInput | SortOrder
    submittedById?: SortOrderInput | SortOrder
    approvedAt?: SortOrderInput | SortOrder
    approvedById?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    kpi?: KpiOrderByWithRelationInput
    department?: DepartmentOrderByWithRelationInput
    submittedBy?: UserOrderByWithRelationInput
    approvedBy?: UserOrderByWithRelationInput
  }

  export type KpiResultWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    kpiId_departmentId_fiscalYear_month?: KpiResultKpiIdDepartmentIdFiscalYearMonthCompoundUniqueInput
    AND?: KpiResultWhereInput | KpiResultWhereInput[]
    OR?: KpiResultWhereInput[]
    NOT?: KpiResultWhereInput | KpiResultWhereInput[]
    kpiId?: IntFilter<"KpiResult"> | number
    departmentId?: IntFilter<"KpiResult"> | number
    fiscalYear?: IntFilter<"KpiResult"> | number
    month?: IntNullableFilter<"KpiResult"> | number | null
    quarter?: IntNullableFilter<"KpiResult"> | number | null
    numerator?: FloatNullableFilter<"KpiResult"> | number | null
    denominator?: FloatNullableFilter<"KpiResult"> | number | null
    actualValue?: FloatFilter<"KpiResult"> | number
    status?: StringFilter<"KpiResult"> | string
    remarks?: StringNullableFilter<"KpiResult"> | string | null
    submittedAt?: DateTimeNullableFilter<"KpiResult"> | Date | string | null
    submittedById?: IntNullableFilter<"KpiResult"> | number | null
    approvedAt?: DateTimeNullableFilter<"KpiResult"> | Date | string | null
    approvedById?: IntNullableFilter<"KpiResult"> | number | null
    createdAt?: DateTimeFilter<"KpiResult"> | Date | string
    updatedAt?: DateTimeFilter<"KpiResult"> | Date | string
    kpi?: XOR<KpiScalarRelationFilter, KpiWhereInput>
    department?: XOR<DepartmentScalarRelationFilter, DepartmentWhereInput>
    submittedBy?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    approvedBy?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
  }, "id" | "kpiId_departmentId_fiscalYear_month">

  export type KpiResultOrderByWithAggregationInput = {
    id?: SortOrder
    kpiId?: SortOrder
    departmentId?: SortOrder
    fiscalYear?: SortOrder
    month?: SortOrderInput | SortOrder
    quarter?: SortOrderInput | SortOrder
    numerator?: SortOrderInput | SortOrder
    denominator?: SortOrderInput | SortOrder
    actualValue?: SortOrder
    status?: SortOrder
    remarks?: SortOrderInput | SortOrder
    submittedAt?: SortOrderInput | SortOrder
    submittedById?: SortOrderInput | SortOrder
    approvedAt?: SortOrderInput | SortOrder
    approvedById?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: KpiResultCountOrderByAggregateInput
    _avg?: KpiResultAvgOrderByAggregateInput
    _max?: KpiResultMaxOrderByAggregateInput
    _min?: KpiResultMinOrderByAggregateInput
    _sum?: KpiResultSumOrderByAggregateInput
  }

  export type KpiResultScalarWhereWithAggregatesInput = {
    AND?: KpiResultScalarWhereWithAggregatesInput | KpiResultScalarWhereWithAggregatesInput[]
    OR?: KpiResultScalarWhereWithAggregatesInput[]
    NOT?: KpiResultScalarWhereWithAggregatesInput | KpiResultScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"KpiResult"> | number
    kpiId?: IntWithAggregatesFilter<"KpiResult"> | number
    departmentId?: IntWithAggregatesFilter<"KpiResult"> | number
    fiscalYear?: IntWithAggregatesFilter<"KpiResult"> | number
    month?: IntNullableWithAggregatesFilter<"KpiResult"> | number | null
    quarter?: IntNullableWithAggregatesFilter<"KpiResult"> | number | null
    numerator?: FloatNullableWithAggregatesFilter<"KpiResult"> | number | null
    denominator?: FloatNullableWithAggregatesFilter<"KpiResult"> | number | null
    actualValue?: FloatWithAggregatesFilter<"KpiResult"> | number
    status?: StringWithAggregatesFilter<"KpiResult"> | string
    remarks?: StringNullableWithAggregatesFilter<"KpiResult"> | string | null
    submittedAt?: DateTimeNullableWithAggregatesFilter<"KpiResult"> | Date | string | null
    submittedById?: IntNullableWithAggregatesFilter<"KpiResult"> | number | null
    approvedAt?: DateTimeNullableWithAggregatesFilter<"KpiResult"> | Date | string | null
    approvedById?: IntNullableWithAggregatesFilter<"KpiResult"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"KpiResult"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"KpiResult"> | Date | string
  }

  export type RoleWhereInput = {
    AND?: RoleWhereInput | RoleWhereInput[]
    OR?: RoleWhereInput[]
    NOT?: RoleWhereInput | RoleWhereInput[]
    id?: IntFilter<"Role"> | number
    code?: StringFilter<"Role"> | string
    name?: StringFilter<"Role"> | string
    description?: StringNullableFilter<"Role"> | string | null
    permissions?: StringNullableFilter<"Role"> | string | null
    createdAt?: DateTimeFilter<"Role"> | Date | string
    updatedAt?: DateTimeFilter<"Role"> | Date | string
    users?: UserListRelationFilter
  }

  export type RoleOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    permissions?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    users?: UserOrderByRelationAggregateInput
  }

  export type RoleWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    code?: string
    AND?: RoleWhereInput | RoleWhereInput[]
    OR?: RoleWhereInput[]
    NOT?: RoleWhereInput | RoleWhereInput[]
    name?: StringFilter<"Role"> | string
    description?: StringNullableFilter<"Role"> | string | null
    permissions?: StringNullableFilter<"Role"> | string | null
    createdAt?: DateTimeFilter<"Role"> | Date | string
    updatedAt?: DateTimeFilter<"Role"> | Date | string
    users?: UserListRelationFilter
  }, "id" | "code">

  export type RoleOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    permissions?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: RoleCountOrderByAggregateInput
    _avg?: RoleAvgOrderByAggregateInput
    _max?: RoleMaxOrderByAggregateInput
    _min?: RoleMinOrderByAggregateInput
    _sum?: RoleSumOrderByAggregateInput
  }

  export type RoleScalarWhereWithAggregatesInput = {
    AND?: RoleScalarWhereWithAggregatesInput | RoleScalarWhereWithAggregatesInput[]
    OR?: RoleScalarWhereWithAggregatesInput[]
    NOT?: RoleScalarWhereWithAggregatesInput | RoleScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Role"> | number
    code?: StringWithAggregatesFilter<"Role"> | string
    name?: StringWithAggregatesFilter<"Role"> | string
    description?: StringNullableWithAggregatesFilter<"Role"> | string | null
    permissions?: StringNullableWithAggregatesFilter<"Role"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Role"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Role"> | Date | string
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    employeeId?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    firstName?: StringFilter<"User"> | string
    lastName?: StringFilter<"User"> | string
    phone?: StringNullableFilter<"User"> | string | null
    position?: StringNullableFilter<"User"> | string | null
    hospitalId?: IntNullableFilter<"User"> | number | null
    departmentId?: IntNullableFilter<"User"> | number | null
    roleId?: IntFilter<"User"> | number
    isActive?: BoolFilter<"User"> | boolean
    lastLoginAt?: DateTimeNullableFilter<"User"> | Date | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    hospital?: XOR<HospitalNullableScalarRelationFilter, HospitalWhereInput> | null
    department?: XOR<DepartmentNullableScalarRelationFilter, DepartmentWhereInput> | null
    role?: XOR<RoleScalarRelationFilter, RoleWhereInput>
    submittedResults?: KpiResultListRelationFilter
    approvedResults?: KpiResultListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    employeeId?: SortOrder
    email?: SortOrder
    password?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    phone?: SortOrderInput | SortOrder
    position?: SortOrderInput | SortOrder
    hospitalId?: SortOrderInput | SortOrder
    departmentId?: SortOrderInput | SortOrder
    roleId?: SortOrder
    isActive?: SortOrder
    lastLoginAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    hospital?: HospitalOrderByWithRelationInput
    department?: DepartmentOrderByWithRelationInput
    role?: RoleOrderByWithRelationInput
    submittedResults?: KpiResultOrderByRelationAggregateInput
    approvedResults?: KpiResultOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    employeeId?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringFilter<"User"> | string
    firstName?: StringFilter<"User"> | string
    lastName?: StringFilter<"User"> | string
    phone?: StringNullableFilter<"User"> | string | null
    position?: StringNullableFilter<"User"> | string | null
    hospitalId?: IntNullableFilter<"User"> | number | null
    departmentId?: IntNullableFilter<"User"> | number | null
    roleId?: IntFilter<"User"> | number
    isActive?: BoolFilter<"User"> | boolean
    lastLoginAt?: DateTimeNullableFilter<"User"> | Date | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    hospital?: XOR<HospitalNullableScalarRelationFilter, HospitalWhereInput> | null
    department?: XOR<DepartmentNullableScalarRelationFilter, DepartmentWhereInput> | null
    role?: XOR<RoleScalarRelationFilter, RoleWhereInput>
    submittedResults?: KpiResultListRelationFilter
    approvedResults?: KpiResultListRelationFilter
  }, "id" | "employeeId" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    employeeId?: SortOrder
    email?: SortOrder
    password?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    phone?: SortOrderInput | SortOrder
    position?: SortOrderInput | SortOrder
    hospitalId?: SortOrderInput | SortOrder
    departmentId?: SortOrderInput | SortOrder
    roleId?: SortOrder
    isActive?: SortOrder
    lastLoginAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    employeeId?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    firstName?: StringWithAggregatesFilter<"User"> | string
    lastName?: StringWithAggregatesFilter<"User"> | string
    phone?: StringNullableWithAggregatesFilter<"User"> | string | null
    position?: StringNullableWithAggregatesFilter<"User"> | string | null
    hospitalId?: IntNullableWithAggregatesFilter<"User"> | number | null
    departmentId?: IntNullableWithAggregatesFilter<"User"> | number | null
    roleId?: IntWithAggregatesFilter<"User"> | number
    isActive?: BoolWithAggregatesFilter<"User"> | boolean
    lastLoginAt?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type AuditLogWhereInput = {
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    id?: IntFilter<"AuditLog"> | number
    tableName?: StringFilter<"AuditLog"> | string
    recordId?: IntFilter<"AuditLog"> | number
    action?: StringFilter<"AuditLog"> | string
    oldValues?: StringNullableFilter<"AuditLog"> | string | null
    newValues?: StringNullableFilter<"AuditLog"> | string | null
    userId?: IntNullableFilter<"AuditLog"> | number | null
    ipAddress?: StringNullableFilter<"AuditLog"> | string | null
    userAgent?: StringNullableFilter<"AuditLog"> | string | null
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
  }

  export type AuditLogOrderByWithRelationInput = {
    id?: SortOrder
    tableName?: SortOrder
    recordId?: SortOrder
    action?: SortOrder
    oldValues?: SortOrderInput | SortOrder
    newValues?: SortOrderInput | SortOrder
    userId?: SortOrderInput | SortOrder
    ipAddress?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    tableName?: StringFilter<"AuditLog"> | string
    recordId?: IntFilter<"AuditLog"> | number
    action?: StringFilter<"AuditLog"> | string
    oldValues?: StringNullableFilter<"AuditLog"> | string | null
    newValues?: StringNullableFilter<"AuditLog"> | string | null
    userId?: IntNullableFilter<"AuditLog"> | number | null
    ipAddress?: StringNullableFilter<"AuditLog"> | string | null
    userAgent?: StringNullableFilter<"AuditLog"> | string | null
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
  }, "id">

  export type AuditLogOrderByWithAggregationInput = {
    id?: SortOrder
    tableName?: SortOrder
    recordId?: SortOrder
    action?: SortOrder
    oldValues?: SortOrderInput | SortOrder
    newValues?: SortOrderInput | SortOrder
    userId?: SortOrderInput | SortOrder
    ipAddress?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AuditLogCountOrderByAggregateInput
    _avg?: AuditLogAvgOrderByAggregateInput
    _max?: AuditLogMaxOrderByAggregateInput
    _min?: AuditLogMinOrderByAggregateInput
    _sum?: AuditLogSumOrderByAggregateInput
  }

  export type AuditLogScalarWhereWithAggregatesInput = {
    AND?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    OR?: AuditLogScalarWhereWithAggregatesInput[]
    NOT?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"AuditLog"> | number
    tableName?: StringWithAggregatesFilter<"AuditLog"> | string
    recordId?: IntWithAggregatesFilter<"AuditLog"> | number
    action?: StringWithAggregatesFilter<"AuditLog"> | string
    oldValues?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    newValues?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    userId?: IntNullableWithAggregatesFilter<"AuditLog"> | number | null
    ipAddress?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    userAgent?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"AuditLog"> | Date | string
  }

  export type KpiDashboardWhereInput = {
    AND?: KpiDashboardWhereInput | KpiDashboardWhereInput[]
    OR?: KpiDashboardWhereInput[]
    NOT?: KpiDashboardWhereInput | KpiDashboardWhereInput[]
    id?: IntFilter<"KpiDashboard"> | number
    name?: StringFilter<"KpiDashboard"> | string
    description?: StringNullableFilter<"KpiDashboard"> | string | null
    config?: StringNullableFilter<"KpiDashboard"> | string | null
    isDefault?: BoolFilter<"KpiDashboard"> | boolean
    isActive?: BoolFilter<"KpiDashboard"> | boolean
    createdById?: IntNullableFilter<"KpiDashboard"> | number | null
    createdAt?: DateTimeFilter<"KpiDashboard"> | Date | string
    updatedAt?: DateTimeFilter<"KpiDashboard"> | Date | string
  }

  export type KpiDashboardOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    config?: SortOrderInput | SortOrder
    isDefault?: SortOrder
    isActive?: SortOrder
    createdById?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type KpiDashboardWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: KpiDashboardWhereInput | KpiDashboardWhereInput[]
    OR?: KpiDashboardWhereInput[]
    NOT?: KpiDashboardWhereInput | KpiDashboardWhereInput[]
    name?: StringFilter<"KpiDashboard"> | string
    description?: StringNullableFilter<"KpiDashboard"> | string | null
    config?: StringNullableFilter<"KpiDashboard"> | string | null
    isDefault?: BoolFilter<"KpiDashboard"> | boolean
    isActive?: BoolFilter<"KpiDashboard"> | boolean
    createdById?: IntNullableFilter<"KpiDashboard"> | number | null
    createdAt?: DateTimeFilter<"KpiDashboard"> | Date | string
    updatedAt?: DateTimeFilter<"KpiDashboard"> | Date | string
  }, "id">

  export type KpiDashboardOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    config?: SortOrderInput | SortOrder
    isDefault?: SortOrder
    isActive?: SortOrder
    createdById?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: KpiDashboardCountOrderByAggregateInput
    _avg?: KpiDashboardAvgOrderByAggregateInput
    _max?: KpiDashboardMaxOrderByAggregateInput
    _min?: KpiDashboardMinOrderByAggregateInput
    _sum?: KpiDashboardSumOrderByAggregateInput
  }

  export type KpiDashboardScalarWhereWithAggregatesInput = {
    AND?: KpiDashboardScalarWhereWithAggregatesInput | KpiDashboardScalarWhereWithAggregatesInput[]
    OR?: KpiDashboardScalarWhereWithAggregatesInput[]
    NOT?: KpiDashboardScalarWhereWithAggregatesInput | KpiDashboardScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"KpiDashboard"> | number
    name?: StringWithAggregatesFilter<"KpiDashboard"> | string
    description?: StringNullableWithAggregatesFilter<"KpiDashboard"> | string | null
    config?: StringNullableWithAggregatesFilter<"KpiDashboard"> | string | null
    isDefault?: BoolWithAggregatesFilter<"KpiDashboard"> | boolean
    isActive?: BoolWithAggregatesFilter<"KpiDashboard"> | boolean
    createdById?: IntNullableWithAggregatesFilter<"KpiDashboard"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"KpiDashboard"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"KpiDashboard"> | Date | string
  }

  export type HospitalCreateInput = {
    code: string
    name: string
    nameEn?: string | null
    address?: string | null
    phone?: string | null
    email?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    departments?: DepartmentCreateNestedManyWithoutHospitalInput
    users?: UserCreateNestedManyWithoutHospitalInput
  }

  export type HospitalUncheckedCreateInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    address?: string | null
    phone?: string | null
    email?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    departments?: DepartmentUncheckedCreateNestedManyWithoutHospitalInput
    users?: UserUncheckedCreateNestedManyWithoutHospitalInput
  }

  export type HospitalUpdateInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    departments?: DepartmentUpdateManyWithoutHospitalNestedInput
    users?: UserUpdateManyWithoutHospitalNestedInput
  }

  export type HospitalUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    departments?: DepartmentUncheckedUpdateManyWithoutHospitalNestedInput
    users?: UserUncheckedUpdateManyWithoutHospitalNestedInput
  }

  export type HospitalCreateManyInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    address?: string | null
    phone?: string | null
    email?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type HospitalUpdateManyMutationInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type HospitalUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DepartmentCreateInput = {
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    hospital: HospitalCreateNestedOneWithoutDepartmentsInput
    parent?: DepartmentCreateNestedOneWithoutChildrenInput
    children?: DepartmentCreateNestedManyWithoutParentInput
    kpis?: KpiCreateNestedManyWithoutDepartmentInput
    users?: UserCreateNestedManyWithoutDepartmentInput
    kpiResults?: KpiResultCreateNestedManyWithoutDepartmentInput
  }

  export type DepartmentUncheckedCreateInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    hospitalId: number
    parentId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: DepartmentUncheckedCreateNestedManyWithoutParentInput
    kpis?: KpiUncheckedCreateNestedManyWithoutDepartmentInput
    users?: UserUncheckedCreateNestedManyWithoutDepartmentInput
    kpiResults?: KpiResultUncheckedCreateNestedManyWithoutDepartmentInput
  }

  export type DepartmentUpdateInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hospital?: HospitalUpdateOneRequiredWithoutDepartmentsNestedInput
    parent?: DepartmentUpdateOneWithoutChildrenNestedInput
    children?: DepartmentUpdateManyWithoutParentNestedInput
    kpis?: KpiUpdateManyWithoutDepartmentNestedInput
    users?: UserUpdateManyWithoutDepartmentNestedInput
    kpiResults?: KpiResultUpdateManyWithoutDepartmentNestedInput
  }

  export type DepartmentUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalId?: IntFieldUpdateOperationsInput | number
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: DepartmentUncheckedUpdateManyWithoutParentNestedInput
    kpis?: KpiUncheckedUpdateManyWithoutDepartmentNestedInput
    users?: UserUncheckedUpdateManyWithoutDepartmentNestedInput
    kpiResults?: KpiResultUncheckedUpdateManyWithoutDepartmentNestedInput
  }

  export type DepartmentCreateManyInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    hospitalId: number
    parentId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DepartmentUpdateManyMutationInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DepartmentUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalId?: IntFieldUpdateOperationsInput | number
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiCategoryCreateInput = {
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    sortOrder?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    kpis?: KpiCreateNestedManyWithoutCategoryInput
  }

  export type KpiCategoryUncheckedCreateInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    sortOrder?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    kpis?: KpiUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type KpiCategoryUpdateInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    sortOrder?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    kpis?: KpiUpdateManyWithoutCategoryNestedInput
  }

  export type KpiCategoryUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    sortOrder?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    kpis?: KpiUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type KpiCategoryCreateManyInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    sortOrder?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiCategoryUpdateManyMutationInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    sortOrder?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiCategoryUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    sortOrder?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiCreateInput = {
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    formula?: string | null
    unit?: string | null
    dataType?: string
    frequency?: string
    targetDirection?: string
    minValue?: number | null
    maxValue?: number | null
    isActive?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    category: KpiCategoryCreateNestedOneWithoutKpisInput
    department?: DepartmentCreateNestedOneWithoutKpisInput
    targets?: KpiTargetCreateNestedManyWithoutKpiInput
    results?: KpiResultCreateNestedManyWithoutKpiInput
  }

  export type KpiUncheckedCreateInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    formula?: string | null
    unit?: string | null
    dataType?: string
    frequency?: string
    targetDirection?: string
    minValue?: number | null
    maxValue?: number | null
    categoryId: number
    departmentId?: number | null
    isActive?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    targets?: KpiTargetUncheckedCreateNestedManyWithoutKpiInput
    results?: KpiResultUncheckedCreateNestedManyWithoutKpiInput
  }

  export type KpiUpdateInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    formula?: NullableStringFieldUpdateOperationsInput | string | null
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    dataType?: StringFieldUpdateOperationsInput | string
    frequency?: StringFieldUpdateOperationsInput | string
    targetDirection?: StringFieldUpdateOperationsInput | string
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: KpiCategoryUpdateOneRequiredWithoutKpisNestedInput
    department?: DepartmentUpdateOneWithoutKpisNestedInput
    targets?: KpiTargetUpdateManyWithoutKpiNestedInput
    results?: KpiResultUpdateManyWithoutKpiNestedInput
  }

  export type KpiUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    formula?: NullableStringFieldUpdateOperationsInput | string | null
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    dataType?: StringFieldUpdateOperationsInput | string
    frequency?: StringFieldUpdateOperationsInput | string
    targetDirection?: StringFieldUpdateOperationsInput | string
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    categoryId?: IntFieldUpdateOperationsInput | number
    departmentId?: NullableIntFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    targets?: KpiTargetUncheckedUpdateManyWithoutKpiNestedInput
    results?: KpiResultUncheckedUpdateManyWithoutKpiNestedInput
  }

  export type KpiCreateManyInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    formula?: string | null
    unit?: string | null
    dataType?: string
    frequency?: string
    targetDirection?: string
    minValue?: number | null
    maxValue?: number | null
    categoryId: number
    departmentId?: number | null
    isActive?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiUpdateManyMutationInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    formula?: NullableStringFieldUpdateOperationsInput | string | null
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    dataType?: StringFieldUpdateOperationsInput | string
    frequency?: StringFieldUpdateOperationsInput | string
    targetDirection?: StringFieldUpdateOperationsInput | string
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    formula?: NullableStringFieldUpdateOperationsInput | string | null
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    dataType?: StringFieldUpdateOperationsInput | string
    frequency?: StringFieldUpdateOperationsInput | string
    targetDirection?: StringFieldUpdateOperationsInput | string
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    categoryId?: IntFieldUpdateOperationsInput | number
    departmentId?: NullableIntFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiTargetCreateInput = {
    fiscalYear: number
    targetValue: number
    minValue?: number | null
    maxValue?: number | null
    greenValue?: number | null
    yellowValue?: number | null
    redValue?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    kpi: KpiCreateNestedOneWithoutTargetsInput
  }

  export type KpiTargetUncheckedCreateInput = {
    id?: number
    kpiId: number
    fiscalYear: number
    targetValue: number
    minValue?: number | null
    maxValue?: number | null
    greenValue?: number | null
    yellowValue?: number | null
    redValue?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiTargetUpdateInput = {
    fiscalYear?: IntFieldUpdateOperationsInput | number
    targetValue?: FloatFieldUpdateOperationsInput | number
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    greenValue?: NullableFloatFieldUpdateOperationsInput | number | null
    yellowValue?: NullableFloatFieldUpdateOperationsInput | number | null
    redValue?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    kpi?: KpiUpdateOneRequiredWithoutTargetsNestedInput
  }

  export type KpiTargetUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    kpiId?: IntFieldUpdateOperationsInput | number
    fiscalYear?: IntFieldUpdateOperationsInput | number
    targetValue?: FloatFieldUpdateOperationsInput | number
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    greenValue?: NullableFloatFieldUpdateOperationsInput | number | null
    yellowValue?: NullableFloatFieldUpdateOperationsInput | number | null
    redValue?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiTargetCreateManyInput = {
    id?: number
    kpiId: number
    fiscalYear: number
    targetValue: number
    minValue?: number | null
    maxValue?: number | null
    greenValue?: number | null
    yellowValue?: number | null
    redValue?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiTargetUpdateManyMutationInput = {
    fiscalYear?: IntFieldUpdateOperationsInput | number
    targetValue?: FloatFieldUpdateOperationsInput | number
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    greenValue?: NullableFloatFieldUpdateOperationsInput | number | null
    yellowValue?: NullableFloatFieldUpdateOperationsInput | number | null
    redValue?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiTargetUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    kpiId?: IntFieldUpdateOperationsInput | number
    fiscalYear?: IntFieldUpdateOperationsInput | number
    targetValue?: FloatFieldUpdateOperationsInput | number
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    greenValue?: NullableFloatFieldUpdateOperationsInput | number | null
    yellowValue?: NullableFloatFieldUpdateOperationsInput | number | null
    redValue?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiResultCreateInput = {
    fiscalYear: number
    month?: number | null
    quarter?: number | null
    numerator?: number | null
    denominator?: number | null
    actualValue: number
    status?: string
    remarks?: string | null
    submittedAt?: Date | string | null
    approvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    kpi: KpiCreateNestedOneWithoutResultsInput
    department: DepartmentCreateNestedOneWithoutKpiResultsInput
    submittedBy?: UserCreateNestedOneWithoutSubmittedResultsInput
    approvedBy?: UserCreateNestedOneWithoutApprovedResultsInput
  }

  export type KpiResultUncheckedCreateInput = {
    id?: number
    kpiId: number
    departmentId: number
    fiscalYear: number
    month?: number | null
    quarter?: number | null
    numerator?: number | null
    denominator?: number | null
    actualValue: number
    status?: string
    remarks?: string | null
    submittedAt?: Date | string | null
    submittedById?: number | null
    approvedAt?: Date | string | null
    approvedById?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiResultUpdateInput = {
    fiscalYear?: IntFieldUpdateOperationsInput | number
    month?: NullableIntFieldUpdateOperationsInput | number | null
    quarter?: NullableIntFieldUpdateOperationsInput | number | null
    numerator?: NullableFloatFieldUpdateOperationsInput | number | null
    denominator?: NullableFloatFieldUpdateOperationsInput | number | null
    actualValue?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    kpi?: KpiUpdateOneRequiredWithoutResultsNestedInput
    department?: DepartmentUpdateOneRequiredWithoutKpiResultsNestedInput
    submittedBy?: UserUpdateOneWithoutSubmittedResultsNestedInput
    approvedBy?: UserUpdateOneWithoutApprovedResultsNestedInput
  }

  export type KpiResultUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    kpiId?: IntFieldUpdateOperationsInput | number
    departmentId?: IntFieldUpdateOperationsInput | number
    fiscalYear?: IntFieldUpdateOperationsInput | number
    month?: NullableIntFieldUpdateOperationsInput | number | null
    quarter?: NullableIntFieldUpdateOperationsInput | number | null
    numerator?: NullableFloatFieldUpdateOperationsInput | number | null
    denominator?: NullableFloatFieldUpdateOperationsInput | number | null
    actualValue?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    submittedById?: NullableIntFieldUpdateOperationsInput | number | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedById?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiResultCreateManyInput = {
    id?: number
    kpiId: number
    departmentId: number
    fiscalYear: number
    month?: number | null
    quarter?: number | null
    numerator?: number | null
    denominator?: number | null
    actualValue: number
    status?: string
    remarks?: string | null
    submittedAt?: Date | string | null
    submittedById?: number | null
    approvedAt?: Date | string | null
    approvedById?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiResultUpdateManyMutationInput = {
    fiscalYear?: IntFieldUpdateOperationsInput | number
    month?: NullableIntFieldUpdateOperationsInput | number | null
    quarter?: NullableIntFieldUpdateOperationsInput | number | null
    numerator?: NullableFloatFieldUpdateOperationsInput | number | null
    denominator?: NullableFloatFieldUpdateOperationsInput | number | null
    actualValue?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiResultUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    kpiId?: IntFieldUpdateOperationsInput | number
    departmentId?: IntFieldUpdateOperationsInput | number
    fiscalYear?: IntFieldUpdateOperationsInput | number
    month?: NullableIntFieldUpdateOperationsInput | number | null
    quarter?: NullableIntFieldUpdateOperationsInput | number | null
    numerator?: NullableFloatFieldUpdateOperationsInput | number | null
    denominator?: NullableFloatFieldUpdateOperationsInput | number | null
    actualValue?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    submittedById?: NullableIntFieldUpdateOperationsInput | number | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedById?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoleCreateInput = {
    code: string
    name: string
    description?: string | null
    permissions?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: UserCreateNestedManyWithoutRoleInput
  }

  export type RoleUncheckedCreateInput = {
    id?: number
    code: string
    name: string
    description?: string | null
    permissions?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: UserUncheckedCreateNestedManyWithoutRoleInput
  }

  export type RoleUpdateInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    permissions?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUpdateManyWithoutRoleNestedInput
  }

  export type RoleUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    permissions?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUncheckedUpdateManyWithoutRoleNestedInput
  }

  export type RoleCreateManyInput = {
    id?: number
    code: string
    name: string
    description?: string | null
    permissions?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RoleUpdateManyMutationInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    permissions?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoleUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    permissions?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateInput = {
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string | null
    position?: string | null
    isActive?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    hospital?: HospitalCreateNestedOneWithoutUsersInput
    department?: DepartmentCreateNestedOneWithoutUsersInput
    role: RoleCreateNestedOneWithoutUsersInput
    submittedResults?: KpiResultCreateNestedManyWithoutSubmittedByInput
    approvedResults?: KpiResultCreateNestedManyWithoutApprovedByInput
  }

  export type UserUncheckedCreateInput = {
    id?: number
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string | null
    position?: string | null
    hospitalId?: number | null
    departmentId?: number | null
    roleId: number
    isActive?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    submittedResults?: KpiResultUncheckedCreateNestedManyWithoutSubmittedByInput
    approvedResults?: KpiResultUncheckedCreateNestedManyWithoutApprovedByInput
  }

  export type UserUpdateInput = {
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hospital?: HospitalUpdateOneWithoutUsersNestedInput
    department?: DepartmentUpdateOneWithoutUsersNestedInput
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
    submittedResults?: KpiResultUpdateManyWithoutSubmittedByNestedInput
    approvedResults?: KpiResultUpdateManyWithoutApprovedByNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalId?: NullableIntFieldUpdateOperationsInput | number | null
    departmentId?: NullableIntFieldUpdateOperationsInput | number | null
    roleId?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    submittedResults?: KpiResultUncheckedUpdateManyWithoutSubmittedByNestedInput
    approvedResults?: KpiResultUncheckedUpdateManyWithoutApprovedByNestedInput
  }

  export type UserCreateManyInput = {
    id?: number
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string | null
    position?: string | null
    hospitalId?: number | null
    departmentId?: number | null
    roleId: number
    isActive?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalId?: NullableIntFieldUpdateOperationsInput | number | null
    departmentId?: NullableIntFieldUpdateOperationsInput | number | null
    roleId?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateInput = {
    tableName: string
    recordId: number
    action: string
    oldValues?: string | null
    newValues?: string | null
    userId?: number | null
    ipAddress?: string | null
    userAgent?: string | null
    createdAt?: Date | string
  }

  export type AuditLogUncheckedCreateInput = {
    id?: number
    tableName: string
    recordId: number
    action: string
    oldValues?: string | null
    newValues?: string | null
    userId?: number | null
    ipAddress?: string | null
    userAgent?: string | null
    createdAt?: Date | string
  }

  export type AuditLogUpdateInput = {
    tableName?: StringFieldUpdateOperationsInput | string
    recordId?: IntFieldUpdateOperationsInput | number
    action?: StringFieldUpdateOperationsInput | string
    oldValues?: NullableStringFieldUpdateOperationsInput | string | null
    newValues?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    tableName?: StringFieldUpdateOperationsInput | string
    recordId?: IntFieldUpdateOperationsInput | number
    action?: StringFieldUpdateOperationsInput | string
    oldValues?: NullableStringFieldUpdateOperationsInput | string | null
    newValues?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateManyInput = {
    id?: number
    tableName: string
    recordId: number
    action: string
    oldValues?: string | null
    newValues?: string | null
    userId?: number | null
    ipAddress?: string | null
    userAgent?: string | null
    createdAt?: Date | string
  }

  export type AuditLogUpdateManyMutationInput = {
    tableName?: StringFieldUpdateOperationsInput | string
    recordId?: IntFieldUpdateOperationsInput | number
    action?: StringFieldUpdateOperationsInput | string
    oldValues?: NullableStringFieldUpdateOperationsInput | string | null
    newValues?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    tableName?: StringFieldUpdateOperationsInput | string
    recordId?: IntFieldUpdateOperationsInput | number
    action?: StringFieldUpdateOperationsInput | string
    oldValues?: NullableStringFieldUpdateOperationsInput | string | null
    newValues?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    ipAddress?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiDashboardCreateInput = {
    name: string
    description?: string | null
    config?: string | null
    isDefault?: boolean
    isActive?: boolean
    createdById?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiDashboardUncheckedCreateInput = {
    id?: number
    name: string
    description?: string | null
    config?: string | null
    isDefault?: boolean
    isActive?: boolean
    createdById?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiDashboardUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    config?: NullableStringFieldUpdateOperationsInput | string | null
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdById?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiDashboardUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    config?: NullableStringFieldUpdateOperationsInput | string | null
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdById?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiDashboardCreateManyInput = {
    id?: number
    name: string
    description?: string | null
    config?: string | null
    isDefault?: boolean
    isActive?: boolean
    createdById?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiDashboardUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    config?: NullableStringFieldUpdateOperationsInput | string | null
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdById?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiDashboardUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    config?: NullableStringFieldUpdateOperationsInput | string | null
    isDefault?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdById?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type DepartmentListRelationFilter = {
    every?: DepartmentWhereInput
    some?: DepartmentWhereInput
    none?: DepartmentWhereInput
  }

  export type UserListRelationFilter = {
    every?: UserWhereInput
    some?: UserWhereInput
    none?: UserWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type DepartmentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type HospitalCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrder
    address?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type HospitalAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type HospitalMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrder
    address?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type HospitalMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrder
    address?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type HospitalSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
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
    in?: string[]
    notIn?: string[]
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

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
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

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type HospitalScalarRelationFilter = {
    is?: HospitalWhereInput
    isNot?: HospitalWhereInput
  }

  export type DepartmentNullableScalarRelationFilter = {
    is?: DepartmentWhereInput | null
    isNot?: DepartmentWhereInput | null
  }

  export type KpiListRelationFilter = {
    every?: KpiWhereInput
    some?: KpiWhereInput
    none?: KpiWhereInput
  }

  export type KpiResultListRelationFilter = {
    every?: KpiResultWhereInput
    some?: KpiResultWhereInput
    none?: KpiResultWhereInput
  }

  export type KpiOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type KpiResultOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type DepartmentHospitalIdCodeCompoundUniqueInput = {
    hospitalId: number
    code: string
  }

  export type DepartmentCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrder
    description?: SortOrder
    hospitalId?: SortOrder
    parentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DepartmentAvgOrderByAggregateInput = {
    id?: SortOrder
    hospitalId?: SortOrder
    parentId?: SortOrder
  }

  export type DepartmentMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrder
    description?: SortOrder
    hospitalId?: SortOrder
    parentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DepartmentMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrder
    description?: SortOrder
    hospitalId?: SortOrder
    parentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DepartmentSumOrderByAggregateInput = {
    id?: SortOrder
    hospitalId?: SortOrder
    parentId?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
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

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type KpiCategoryCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrder
    description?: SortOrder
    sortOrder?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type KpiCategoryAvgOrderByAggregateInput = {
    id?: SortOrder
    sortOrder?: SortOrder
  }

  export type KpiCategoryMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrder
    description?: SortOrder
    sortOrder?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type KpiCategoryMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrder
    description?: SortOrder
    sortOrder?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type KpiCategorySumOrderByAggregateInput = {
    id?: SortOrder
    sortOrder?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type KpiCategoryScalarRelationFilter = {
    is?: KpiCategoryWhereInput
    isNot?: KpiCategoryWhereInput
  }

  export type KpiTargetListRelationFilter = {
    every?: KpiTargetWhereInput
    some?: KpiTargetWhereInput
    none?: KpiTargetWhereInput
  }

  export type KpiTargetOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type KpiCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrder
    description?: SortOrder
    formula?: SortOrder
    unit?: SortOrder
    dataType?: SortOrder
    frequency?: SortOrder
    targetDirection?: SortOrder
    minValue?: SortOrder
    maxValue?: SortOrder
    categoryId?: SortOrder
    departmentId?: SortOrder
    isActive?: SortOrder
    sortOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type KpiAvgOrderByAggregateInput = {
    id?: SortOrder
    minValue?: SortOrder
    maxValue?: SortOrder
    categoryId?: SortOrder
    departmentId?: SortOrder
    sortOrder?: SortOrder
  }

  export type KpiMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrder
    description?: SortOrder
    formula?: SortOrder
    unit?: SortOrder
    dataType?: SortOrder
    frequency?: SortOrder
    targetDirection?: SortOrder
    minValue?: SortOrder
    maxValue?: SortOrder
    categoryId?: SortOrder
    departmentId?: SortOrder
    isActive?: SortOrder
    sortOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type KpiMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    nameEn?: SortOrder
    description?: SortOrder
    formula?: SortOrder
    unit?: SortOrder
    dataType?: SortOrder
    frequency?: SortOrder
    targetDirection?: SortOrder
    minValue?: SortOrder
    maxValue?: SortOrder
    categoryId?: SortOrder
    departmentId?: SortOrder
    isActive?: SortOrder
    sortOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type KpiSumOrderByAggregateInput = {
    id?: SortOrder
    minValue?: SortOrder
    maxValue?: SortOrder
    categoryId?: SortOrder
    departmentId?: SortOrder
    sortOrder?: SortOrder
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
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

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type KpiScalarRelationFilter = {
    is?: KpiWhereInput
    isNot?: KpiWhereInput
  }

  export type KpiTargetKpiIdFiscalYearCompoundUniqueInput = {
    kpiId: number
    fiscalYear: number
  }

  export type KpiTargetCountOrderByAggregateInput = {
    id?: SortOrder
    kpiId?: SortOrder
    fiscalYear?: SortOrder
    targetValue?: SortOrder
    minValue?: SortOrder
    maxValue?: SortOrder
    greenValue?: SortOrder
    yellowValue?: SortOrder
    redValue?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type KpiTargetAvgOrderByAggregateInput = {
    id?: SortOrder
    kpiId?: SortOrder
    fiscalYear?: SortOrder
    targetValue?: SortOrder
    minValue?: SortOrder
    maxValue?: SortOrder
    greenValue?: SortOrder
    yellowValue?: SortOrder
    redValue?: SortOrder
  }

  export type KpiTargetMaxOrderByAggregateInput = {
    id?: SortOrder
    kpiId?: SortOrder
    fiscalYear?: SortOrder
    targetValue?: SortOrder
    minValue?: SortOrder
    maxValue?: SortOrder
    greenValue?: SortOrder
    yellowValue?: SortOrder
    redValue?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type KpiTargetMinOrderByAggregateInput = {
    id?: SortOrder
    kpiId?: SortOrder
    fiscalYear?: SortOrder
    targetValue?: SortOrder
    minValue?: SortOrder
    maxValue?: SortOrder
    greenValue?: SortOrder
    yellowValue?: SortOrder
    redValue?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type KpiTargetSumOrderByAggregateInput = {
    id?: SortOrder
    kpiId?: SortOrder
    fiscalYear?: SortOrder
    targetValue?: SortOrder
    minValue?: SortOrder
    maxValue?: SortOrder
    greenValue?: SortOrder
    yellowValue?: SortOrder
    redValue?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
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

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type DepartmentScalarRelationFilter = {
    is?: DepartmentWhereInput
    isNot?: DepartmentWhereInput
  }

  export type UserNullableScalarRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type KpiResultKpiIdDepartmentIdFiscalYearMonthCompoundUniqueInput = {
    kpiId: number
    departmentId: number
    fiscalYear: number
    month: number
  }

  export type KpiResultCountOrderByAggregateInput = {
    id?: SortOrder
    kpiId?: SortOrder
    departmentId?: SortOrder
    fiscalYear?: SortOrder
    month?: SortOrder
    quarter?: SortOrder
    numerator?: SortOrder
    denominator?: SortOrder
    actualValue?: SortOrder
    status?: SortOrder
    remarks?: SortOrder
    submittedAt?: SortOrder
    submittedById?: SortOrder
    approvedAt?: SortOrder
    approvedById?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type KpiResultAvgOrderByAggregateInput = {
    id?: SortOrder
    kpiId?: SortOrder
    departmentId?: SortOrder
    fiscalYear?: SortOrder
    month?: SortOrder
    quarter?: SortOrder
    numerator?: SortOrder
    denominator?: SortOrder
    actualValue?: SortOrder
    submittedById?: SortOrder
    approvedById?: SortOrder
  }

  export type KpiResultMaxOrderByAggregateInput = {
    id?: SortOrder
    kpiId?: SortOrder
    departmentId?: SortOrder
    fiscalYear?: SortOrder
    month?: SortOrder
    quarter?: SortOrder
    numerator?: SortOrder
    denominator?: SortOrder
    actualValue?: SortOrder
    status?: SortOrder
    remarks?: SortOrder
    submittedAt?: SortOrder
    submittedById?: SortOrder
    approvedAt?: SortOrder
    approvedById?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type KpiResultMinOrderByAggregateInput = {
    id?: SortOrder
    kpiId?: SortOrder
    departmentId?: SortOrder
    fiscalYear?: SortOrder
    month?: SortOrder
    quarter?: SortOrder
    numerator?: SortOrder
    denominator?: SortOrder
    actualValue?: SortOrder
    status?: SortOrder
    remarks?: SortOrder
    submittedAt?: SortOrder
    submittedById?: SortOrder
    approvedAt?: SortOrder
    approvedById?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type KpiResultSumOrderByAggregateInput = {
    id?: SortOrder
    kpiId?: SortOrder
    departmentId?: SortOrder
    fiscalYear?: SortOrder
    month?: SortOrder
    quarter?: SortOrder
    numerator?: SortOrder
    denominator?: SortOrder
    actualValue?: SortOrder
    submittedById?: SortOrder
    approvedById?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type RoleCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrder
    permissions?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RoleAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type RoleMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrder
    permissions?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RoleMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrder
    permissions?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RoleSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type HospitalNullableScalarRelationFilter = {
    is?: HospitalWhereInput | null
    isNot?: HospitalWhereInput | null
  }

  export type RoleScalarRelationFilter = {
    is?: RoleWhereInput
    isNot?: RoleWhereInput
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    employeeId?: SortOrder
    email?: SortOrder
    password?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    phone?: SortOrder
    position?: SortOrder
    hospitalId?: SortOrder
    departmentId?: SortOrder
    roleId?: SortOrder
    isActive?: SortOrder
    lastLoginAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
    hospitalId?: SortOrder
    departmentId?: SortOrder
    roleId?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    employeeId?: SortOrder
    email?: SortOrder
    password?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    phone?: SortOrder
    position?: SortOrder
    hospitalId?: SortOrder
    departmentId?: SortOrder
    roleId?: SortOrder
    isActive?: SortOrder
    lastLoginAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    employeeId?: SortOrder
    email?: SortOrder
    password?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    phone?: SortOrder
    position?: SortOrder
    hospitalId?: SortOrder
    departmentId?: SortOrder
    roleId?: SortOrder
    isActive?: SortOrder
    lastLoginAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
    hospitalId?: SortOrder
    departmentId?: SortOrder
    roleId?: SortOrder
  }

  export type AuditLogCountOrderByAggregateInput = {
    id?: SortOrder
    tableName?: SortOrder
    recordId?: SortOrder
    action?: SortOrder
    oldValues?: SortOrder
    newValues?: SortOrder
    userId?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogAvgOrderByAggregateInput = {
    id?: SortOrder
    recordId?: SortOrder
    userId?: SortOrder
  }

  export type AuditLogMaxOrderByAggregateInput = {
    id?: SortOrder
    tableName?: SortOrder
    recordId?: SortOrder
    action?: SortOrder
    oldValues?: SortOrder
    newValues?: SortOrder
    userId?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogMinOrderByAggregateInput = {
    id?: SortOrder
    tableName?: SortOrder
    recordId?: SortOrder
    action?: SortOrder
    oldValues?: SortOrder
    newValues?: SortOrder
    userId?: SortOrder
    ipAddress?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogSumOrderByAggregateInput = {
    id?: SortOrder
    recordId?: SortOrder
    userId?: SortOrder
  }

  export type KpiDashboardCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    config?: SortOrder
    isDefault?: SortOrder
    isActive?: SortOrder
    createdById?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type KpiDashboardAvgOrderByAggregateInput = {
    id?: SortOrder
    createdById?: SortOrder
  }

  export type KpiDashboardMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    config?: SortOrder
    isDefault?: SortOrder
    isActive?: SortOrder
    createdById?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type KpiDashboardMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    config?: SortOrder
    isDefault?: SortOrder
    isActive?: SortOrder
    createdById?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type KpiDashboardSumOrderByAggregateInput = {
    id?: SortOrder
    createdById?: SortOrder
  }

  export type DepartmentCreateNestedManyWithoutHospitalInput = {
    create?: XOR<DepartmentCreateWithoutHospitalInput, DepartmentUncheckedCreateWithoutHospitalInput> | DepartmentCreateWithoutHospitalInput[] | DepartmentUncheckedCreateWithoutHospitalInput[]
    connectOrCreate?: DepartmentCreateOrConnectWithoutHospitalInput | DepartmentCreateOrConnectWithoutHospitalInput[]
    createMany?: DepartmentCreateManyHospitalInputEnvelope
    connect?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
  }

  export type UserCreateNestedManyWithoutHospitalInput = {
    create?: XOR<UserCreateWithoutHospitalInput, UserUncheckedCreateWithoutHospitalInput> | UserCreateWithoutHospitalInput[] | UserUncheckedCreateWithoutHospitalInput[]
    connectOrCreate?: UserCreateOrConnectWithoutHospitalInput | UserCreateOrConnectWithoutHospitalInput[]
    createMany?: UserCreateManyHospitalInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type DepartmentUncheckedCreateNestedManyWithoutHospitalInput = {
    create?: XOR<DepartmentCreateWithoutHospitalInput, DepartmentUncheckedCreateWithoutHospitalInput> | DepartmentCreateWithoutHospitalInput[] | DepartmentUncheckedCreateWithoutHospitalInput[]
    connectOrCreate?: DepartmentCreateOrConnectWithoutHospitalInput | DepartmentCreateOrConnectWithoutHospitalInput[]
    createMany?: DepartmentCreateManyHospitalInputEnvelope
    connect?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutHospitalInput = {
    create?: XOR<UserCreateWithoutHospitalInput, UserUncheckedCreateWithoutHospitalInput> | UserCreateWithoutHospitalInput[] | UserUncheckedCreateWithoutHospitalInput[]
    connectOrCreate?: UserCreateOrConnectWithoutHospitalInput | UserCreateOrConnectWithoutHospitalInput[]
    createMany?: UserCreateManyHospitalInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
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

  export type DepartmentUpdateManyWithoutHospitalNestedInput = {
    create?: XOR<DepartmentCreateWithoutHospitalInput, DepartmentUncheckedCreateWithoutHospitalInput> | DepartmentCreateWithoutHospitalInput[] | DepartmentUncheckedCreateWithoutHospitalInput[]
    connectOrCreate?: DepartmentCreateOrConnectWithoutHospitalInput | DepartmentCreateOrConnectWithoutHospitalInput[]
    upsert?: DepartmentUpsertWithWhereUniqueWithoutHospitalInput | DepartmentUpsertWithWhereUniqueWithoutHospitalInput[]
    createMany?: DepartmentCreateManyHospitalInputEnvelope
    set?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
    disconnect?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
    delete?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
    connect?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
    update?: DepartmentUpdateWithWhereUniqueWithoutHospitalInput | DepartmentUpdateWithWhereUniqueWithoutHospitalInput[]
    updateMany?: DepartmentUpdateManyWithWhereWithoutHospitalInput | DepartmentUpdateManyWithWhereWithoutHospitalInput[]
    deleteMany?: DepartmentScalarWhereInput | DepartmentScalarWhereInput[]
  }

  export type UserUpdateManyWithoutHospitalNestedInput = {
    create?: XOR<UserCreateWithoutHospitalInput, UserUncheckedCreateWithoutHospitalInput> | UserCreateWithoutHospitalInput[] | UserUncheckedCreateWithoutHospitalInput[]
    connectOrCreate?: UserCreateOrConnectWithoutHospitalInput | UserCreateOrConnectWithoutHospitalInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutHospitalInput | UserUpsertWithWhereUniqueWithoutHospitalInput[]
    createMany?: UserCreateManyHospitalInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutHospitalInput | UserUpdateWithWhereUniqueWithoutHospitalInput[]
    updateMany?: UserUpdateManyWithWhereWithoutHospitalInput | UserUpdateManyWithWhereWithoutHospitalInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DepartmentUncheckedUpdateManyWithoutHospitalNestedInput = {
    create?: XOR<DepartmentCreateWithoutHospitalInput, DepartmentUncheckedCreateWithoutHospitalInput> | DepartmentCreateWithoutHospitalInput[] | DepartmentUncheckedCreateWithoutHospitalInput[]
    connectOrCreate?: DepartmentCreateOrConnectWithoutHospitalInput | DepartmentCreateOrConnectWithoutHospitalInput[]
    upsert?: DepartmentUpsertWithWhereUniqueWithoutHospitalInput | DepartmentUpsertWithWhereUniqueWithoutHospitalInput[]
    createMany?: DepartmentCreateManyHospitalInputEnvelope
    set?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
    disconnect?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
    delete?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
    connect?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
    update?: DepartmentUpdateWithWhereUniqueWithoutHospitalInput | DepartmentUpdateWithWhereUniqueWithoutHospitalInput[]
    updateMany?: DepartmentUpdateManyWithWhereWithoutHospitalInput | DepartmentUpdateManyWithWhereWithoutHospitalInput[]
    deleteMany?: DepartmentScalarWhereInput | DepartmentScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutHospitalNestedInput = {
    create?: XOR<UserCreateWithoutHospitalInput, UserUncheckedCreateWithoutHospitalInput> | UserCreateWithoutHospitalInput[] | UserUncheckedCreateWithoutHospitalInput[]
    connectOrCreate?: UserCreateOrConnectWithoutHospitalInput | UserCreateOrConnectWithoutHospitalInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutHospitalInput | UserUpsertWithWhereUniqueWithoutHospitalInput[]
    createMany?: UserCreateManyHospitalInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutHospitalInput | UserUpdateWithWhereUniqueWithoutHospitalInput[]
    updateMany?: UserUpdateManyWithWhereWithoutHospitalInput | UserUpdateManyWithWhereWithoutHospitalInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type HospitalCreateNestedOneWithoutDepartmentsInput = {
    create?: XOR<HospitalCreateWithoutDepartmentsInput, HospitalUncheckedCreateWithoutDepartmentsInput>
    connectOrCreate?: HospitalCreateOrConnectWithoutDepartmentsInput
    connect?: HospitalWhereUniqueInput
  }

  export type DepartmentCreateNestedOneWithoutChildrenInput = {
    create?: XOR<DepartmentCreateWithoutChildrenInput, DepartmentUncheckedCreateWithoutChildrenInput>
    connectOrCreate?: DepartmentCreateOrConnectWithoutChildrenInput
    connect?: DepartmentWhereUniqueInput
  }

  export type DepartmentCreateNestedManyWithoutParentInput = {
    create?: XOR<DepartmentCreateWithoutParentInput, DepartmentUncheckedCreateWithoutParentInput> | DepartmentCreateWithoutParentInput[] | DepartmentUncheckedCreateWithoutParentInput[]
    connectOrCreate?: DepartmentCreateOrConnectWithoutParentInput | DepartmentCreateOrConnectWithoutParentInput[]
    createMany?: DepartmentCreateManyParentInputEnvelope
    connect?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
  }

  export type KpiCreateNestedManyWithoutDepartmentInput = {
    create?: XOR<KpiCreateWithoutDepartmentInput, KpiUncheckedCreateWithoutDepartmentInput> | KpiCreateWithoutDepartmentInput[] | KpiUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: KpiCreateOrConnectWithoutDepartmentInput | KpiCreateOrConnectWithoutDepartmentInput[]
    createMany?: KpiCreateManyDepartmentInputEnvelope
    connect?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
  }

  export type UserCreateNestedManyWithoutDepartmentInput = {
    create?: XOR<UserCreateWithoutDepartmentInput, UserUncheckedCreateWithoutDepartmentInput> | UserCreateWithoutDepartmentInput[] | UserUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: UserCreateOrConnectWithoutDepartmentInput | UserCreateOrConnectWithoutDepartmentInput[]
    createMany?: UserCreateManyDepartmentInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type KpiResultCreateNestedManyWithoutDepartmentInput = {
    create?: XOR<KpiResultCreateWithoutDepartmentInput, KpiResultUncheckedCreateWithoutDepartmentInput> | KpiResultCreateWithoutDepartmentInput[] | KpiResultUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: KpiResultCreateOrConnectWithoutDepartmentInput | KpiResultCreateOrConnectWithoutDepartmentInput[]
    createMany?: KpiResultCreateManyDepartmentInputEnvelope
    connect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
  }

  export type DepartmentUncheckedCreateNestedManyWithoutParentInput = {
    create?: XOR<DepartmentCreateWithoutParentInput, DepartmentUncheckedCreateWithoutParentInput> | DepartmentCreateWithoutParentInput[] | DepartmentUncheckedCreateWithoutParentInput[]
    connectOrCreate?: DepartmentCreateOrConnectWithoutParentInput | DepartmentCreateOrConnectWithoutParentInput[]
    createMany?: DepartmentCreateManyParentInputEnvelope
    connect?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
  }

  export type KpiUncheckedCreateNestedManyWithoutDepartmentInput = {
    create?: XOR<KpiCreateWithoutDepartmentInput, KpiUncheckedCreateWithoutDepartmentInput> | KpiCreateWithoutDepartmentInput[] | KpiUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: KpiCreateOrConnectWithoutDepartmentInput | KpiCreateOrConnectWithoutDepartmentInput[]
    createMany?: KpiCreateManyDepartmentInputEnvelope
    connect?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutDepartmentInput = {
    create?: XOR<UserCreateWithoutDepartmentInput, UserUncheckedCreateWithoutDepartmentInput> | UserCreateWithoutDepartmentInput[] | UserUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: UserCreateOrConnectWithoutDepartmentInput | UserCreateOrConnectWithoutDepartmentInput[]
    createMany?: UserCreateManyDepartmentInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type KpiResultUncheckedCreateNestedManyWithoutDepartmentInput = {
    create?: XOR<KpiResultCreateWithoutDepartmentInput, KpiResultUncheckedCreateWithoutDepartmentInput> | KpiResultCreateWithoutDepartmentInput[] | KpiResultUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: KpiResultCreateOrConnectWithoutDepartmentInput | KpiResultCreateOrConnectWithoutDepartmentInput[]
    createMany?: KpiResultCreateManyDepartmentInputEnvelope
    connect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
  }

  export type HospitalUpdateOneRequiredWithoutDepartmentsNestedInput = {
    create?: XOR<HospitalCreateWithoutDepartmentsInput, HospitalUncheckedCreateWithoutDepartmentsInput>
    connectOrCreate?: HospitalCreateOrConnectWithoutDepartmentsInput
    upsert?: HospitalUpsertWithoutDepartmentsInput
    connect?: HospitalWhereUniqueInput
    update?: XOR<XOR<HospitalUpdateToOneWithWhereWithoutDepartmentsInput, HospitalUpdateWithoutDepartmentsInput>, HospitalUncheckedUpdateWithoutDepartmentsInput>
  }

  export type DepartmentUpdateOneWithoutChildrenNestedInput = {
    create?: XOR<DepartmentCreateWithoutChildrenInput, DepartmentUncheckedCreateWithoutChildrenInput>
    connectOrCreate?: DepartmentCreateOrConnectWithoutChildrenInput
    upsert?: DepartmentUpsertWithoutChildrenInput
    disconnect?: DepartmentWhereInput | boolean
    delete?: DepartmentWhereInput | boolean
    connect?: DepartmentWhereUniqueInput
    update?: XOR<XOR<DepartmentUpdateToOneWithWhereWithoutChildrenInput, DepartmentUpdateWithoutChildrenInput>, DepartmentUncheckedUpdateWithoutChildrenInput>
  }

  export type DepartmentUpdateManyWithoutParentNestedInput = {
    create?: XOR<DepartmentCreateWithoutParentInput, DepartmentUncheckedCreateWithoutParentInput> | DepartmentCreateWithoutParentInput[] | DepartmentUncheckedCreateWithoutParentInput[]
    connectOrCreate?: DepartmentCreateOrConnectWithoutParentInput | DepartmentCreateOrConnectWithoutParentInput[]
    upsert?: DepartmentUpsertWithWhereUniqueWithoutParentInput | DepartmentUpsertWithWhereUniqueWithoutParentInput[]
    createMany?: DepartmentCreateManyParentInputEnvelope
    set?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
    disconnect?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
    delete?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
    connect?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
    update?: DepartmentUpdateWithWhereUniqueWithoutParentInput | DepartmentUpdateWithWhereUniqueWithoutParentInput[]
    updateMany?: DepartmentUpdateManyWithWhereWithoutParentInput | DepartmentUpdateManyWithWhereWithoutParentInput[]
    deleteMany?: DepartmentScalarWhereInput | DepartmentScalarWhereInput[]
  }

  export type KpiUpdateManyWithoutDepartmentNestedInput = {
    create?: XOR<KpiCreateWithoutDepartmentInput, KpiUncheckedCreateWithoutDepartmentInput> | KpiCreateWithoutDepartmentInput[] | KpiUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: KpiCreateOrConnectWithoutDepartmentInput | KpiCreateOrConnectWithoutDepartmentInput[]
    upsert?: KpiUpsertWithWhereUniqueWithoutDepartmentInput | KpiUpsertWithWhereUniqueWithoutDepartmentInput[]
    createMany?: KpiCreateManyDepartmentInputEnvelope
    set?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
    disconnect?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
    delete?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
    connect?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
    update?: KpiUpdateWithWhereUniqueWithoutDepartmentInput | KpiUpdateWithWhereUniqueWithoutDepartmentInput[]
    updateMany?: KpiUpdateManyWithWhereWithoutDepartmentInput | KpiUpdateManyWithWhereWithoutDepartmentInput[]
    deleteMany?: KpiScalarWhereInput | KpiScalarWhereInput[]
  }

  export type UserUpdateManyWithoutDepartmentNestedInput = {
    create?: XOR<UserCreateWithoutDepartmentInput, UserUncheckedCreateWithoutDepartmentInput> | UserCreateWithoutDepartmentInput[] | UserUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: UserCreateOrConnectWithoutDepartmentInput | UserCreateOrConnectWithoutDepartmentInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutDepartmentInput | UserUpsertWithWhereUniqueWithoutDepartmentInput[]
    createMany?: UserCreateManyDepartmentInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutDepartmentInput | UserUpdateWithWhereUniqueWithoutDepartmentInput[]
    updateMany?: UserUpdateManyWithWhereWithoutDepartmentInput | UserUpdateManyWithWhereWithoutDepartmentInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type KpiResultUpdateManyWithoutDepartmentNestedInput = {
    create?: XOR<KpiResultCreateWithoutDepartmentInput, KpiResultUncheckedCreateWithoutDepartmentInput> | KpiResultCreateWithoutDepartmentInput[] | KpiResultUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: KpiResultCreateOrConnectWithoutDepartmentInput | KpiResultCreateOrConnectWithoutDepartmentInput[]
    upsert?: KpiResultUpsertWithWhereUniqueWithoutDepartmentInput | KpiResultUpsertWithWhereUniqueWithoutDepartmentInput[]
    createMany?: KpiResultCreateManyDepartmentInputEnvelope
    set?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    disconnect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    delete?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    connect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    update?: KpiResultUpdateWithWhereUniqueWithoutDepartmentInput | KpiResultUpdateWithWhereUniqueWithoutDepartmentInput[]
    updateMany?: KpiResultUpdateManyWithWhereWithoutDepartmentInput | KpiResultUpdateManyWithWhereWithoutDepartmentInput[]
    deleteMany?: KpiResultScalarWhereInput | KpiResultScalarWhereInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DepartmentUncheckedUpdateManyWithoutParentNestedInput = {
    create?: XOR<DepartmentCreateWithoutParentInput, DepartmentUncheckedCreateWithoutParentInput> | DepartmentCreateWithoutParentInput[] | DepartmentUncheckedCreateWithoutParentInput[]
    connectOrCreate?: DepartmentCreateOrConnectWithoutParentInput | DepartmentCreateOrConnectWithoutParentInput[]
    upsert?: DepartmentUpsertWithWhereUniqueWithoutParentInput | DepartmentUpsertWithWhereUniqueWithoutParentInput[]
    createMany?: DepartmentCreateManyParentInputEnvelope
    set?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
    disconnect?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
    delete?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
    connect?: DepartmentWhereUniqueInput | DepartmentWhereUniqueInput[]
    update?: DepartmentUpdateWithWhereUniqueWithoutParentInput | DepartmentUpdateWithWhereUniqueWithoutParentInput[]
    updateMany?: DepartmentUpdateManyWithWhereWithoutParentInput | DepartmentUpdateManyWithWhereWithoutParentInput[]
    deleteMany?: DepartmentScalarWhereInput | DepartmentScalarWhereInput[]
  }

  export type KpiUncheckedUpdateManyWithoutDepartmentNestedInput = {
    create?: XOR<KpiCreateWithoutDepartmentInput, KpiUncheckedCreateWithoutDepartmentInput> | KpiCreateWithoutDepartmentInput[] | KpiUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: KpiCreateOrConnectWithoutDepartmentInput | KpiCreateOrConnectWithoutDepartmentInput[]
    upsert?: KpiUpsertWithWhereUniqueWithoutDepartmentInput | KpiUpsertWithWhereUniqueWithoutDepartmentInput[]
    createMany?: KpiCreateManyDepartmentInputEnvelope
    set?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
    disconnect?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
    delete?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
    connect?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
    update?: KpiUpdateWithWhereUniqueWithoutDepartmentInput | KpiUpdateWithWhereUniqueWithoutDepartmentInput[]
    updateMany?: KpiUpdateManyWithWhereWithoutDepartmentInput | KpiUpdateManyWithWhereWithoutDepartmentInput[]
    deleteMany?: KpiScalarWhereInput | KpiScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutDepartmentNestedInput = {
    create?: XOR<UserCreateWithoutDepartmentInput, UserUncheckedCreateWithoutDepartmentInput> | UserCreateWithoutDepartmentInput[] | UserUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: UserCreateOrConnectWithoutDepartmentInput | UserCreateOrConnectWithoutDepartmentInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutDepartmentInput | UserUpsertWithWhereUniqueWithoutDepartmentInput[]
    createMany?: UserCreateManyDepartmentInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutDepartmentInput | UserUpdateWithWhereUniqueWithoutDepartmentInput[]
    updateMany?: UserUpdateManyWithWhereWithoutDepartmentInput | UserUpdateManyWithWhereWithoutDepartmentInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type KpiResultUncheckedUpdateManyWithoutDepartmentNestedInput = {
    create?: XOR<KpiResultCreateWithoutDepartmentInput, KpiResultUncheckedCreateWithoutDepartmentInput> | KpiResultCreateWithoutDepartmentInput[] | KpiResultUncheckedCreateWithoutDepartmentInput[]
    connectOrCreate?: KpiResultCreateOrConnectWithoutDepartmentInput | KpiResultCreateOrConnectWithoutDepartmentInput[]
    upsert?: KpiResultUpsertWithWhereUniqueWithoutDepartmentInput | KpiResultUpsertWithWhereUniqueWithoutDepartmentInput[]
    createMany?: KpiResultCreateManyDepartmentInputEnvelope
    set?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    disconnect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    delete?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    connect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    update?: KpiResultUpdateWithWhereUniqueWithoutDepartmentInput | KpiResultUpdateWithWhereUniqueWithoutDepartmentInput[]
    updateMany?: KpiResultUpdateManyWithWhereWithoutDepartmentInput | KpiResultUpdateManyWithWhereWithoutDepartmentInput[]
    deleteMany?: KpiResultScalarWhereInput | KpiResultScalarWhereInput[]
  }

  export type KpiCreateNestedManyWithoutCategoryInput = {
    create?: XOR<KpiCreateWithoutCategoryInput, KpiUncheckedCreateWithoutCategoryInput> | KpiCreateWithoutCategoryInput[] | KpiUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: KpiCreateOrConnectWithoutCategoryInput | KpiCreateOrConnectWithoutCategoryInput[]
    createMany?: KpiCreateManyCategoryInputEnvelope
    connect?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
  }

  export type KpiUncheckedCreateNestedManyWithoutCategoryInput = {
    create?: XOR<KpiCreateWithoutCategoryInput, KpiUncheckedCreateWithoutCategoryInput> | KpiCreateWithoutCategoryInput[] | KpiUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: KpiCreateOrConnectWithoutCategoryInput | KpiCreateOrConnectWithoutCategoryInput[]
    createMany?: KpiCreateManyCategoryInputEnvelope
    connect?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type KpiUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<KpiCreateWithoutCategoryInput, KpiUncheckedCreateWithoutCategoryInput> | KpiCreateWithoutCategoryInput[] | KpiUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: KpiCreateOrConnectWithoutCategoryInput | KpiCreateOrConnectWithoutCategoryInput[]
    upsert?: KpiUpsertWithWhereUniqueWithoutCategoryInput | KpiUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: KpiCreateManyCategoryInputEnvelope
    set?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
    disconnect?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
    delete?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
    connect?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
    update?: KpiUpdateWithWhereUniqueWithoutCategoryInput | KpiUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: KpiUpdateManyWithWhereWithoutCategoryInput | KpiUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: KpiScalarWhereInput | KpiScalarWhereInput[]
  }

  export type KpiUncheckedUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<KpiCreateWithoutCategoryInput, KpiUncheckedCreateWithoutCategoryInput> | KpiCreateWithoutCategoryInput[] | KpiUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: KpiCreateOrConnectWithoutCategoryInput | KpiCreateOrConnectWithoutCategoryInput[]
    upsert?: KpiUpsertWithWhereUniqueWithoutCategoryInput | KpiUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: KpiCreateManyCategoryInputEnvelope
    set?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
    disconnect?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
    delete?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
    connect?: KpiWhereUniqueInput | KpiWhereUniqueInput[]
    update?: KpiUpdateWithWhereUniqueWithoutCategoryInput | KpiUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: KpiUpdateManyWithWhereWithoutCategoryInput | KpiUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: KpiScalarWhereInput | KpiScalarWhereInput[]
  }

  export type KpiCategoryCreateNestedOneWithoutKpisInput = {
    create?: XOR<KpiCategoryCreateWithoutKpisInput, KpiCategoryUncheckedCreateWithoutKpisInput>
    connectOrCreate?: KpiCategoryCreateOrConnectWithoutKpisInput
    connect?: KpiCategoryWhereUniqueInput
  }

  export type DepartmentCreateNestedOneWithoutKpisInput = {
    create?: XOR<DepartmentCreateWithoutKpisInput, DepartmentUncheckedCreateWithoutKpisInput>
    connectOrCreate?: DepartmentCreateOrConnectWithoutKpisInput
    connect?: DepartmentWhereUniqueInput
  }

  export type KpiTargetCreateNestedManyWithoutKpiInput = {
    create?: XOR<KpiTargetCreateWithoutKpiInput, KpiTargetUncheckedCreateWithoutKpiInput> | KpiTargetCreateWithoutKpiInput[] | KpiTargetUncheckedCreateWithoutKpiInput[]
    connectOrCreate?: KpiTargetCreateOrConnectWithoutKpiInput | KpiTargetCreateOrConnectWithoutKpiInput[]
    createMany?: KpiTargetCreateManyKpiInputEnvelope
    connect?: KpiTargetWhereUniqueInput | KpiTargetWhereUniqueInput[]
  }

  export type KpiResultCreateNestedManyWithoutKpiInput = {
    create?: XOR<KpiResultCreateWithoutKpiInput, KpiResultUncheckedCreateWithoutKpiInput> | KpiResultCreateWithoutKpiInput[] | KpiResultUncheckedCreateWithoutKpiInput[]
    connectOrCreate?: KpiResultCreateOrConnectWithoutKpiInput | KpiResultCreateOrConnectWithoutKpiInput[]
    createMany?: KpiResultCreateManyKpiInputEnvelope
    connect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
  }

  export type KpiTargetUncheckedCreateNestedManyWithoutKpiInput = {
    create?: XOR<KpiTargetCreateWithoutKpiInput, KpiTargetUncheckedCreateWithoutKpiInput> | KpiTargetCreateWithoutKpiInput[] | KpiTargetUncheckedCreateWithoutKpiInput[]
    connectOrCreate?: KpiTargetCreateOrConnectWithoutKpiInput | KpiTargetCreateOrConnectWithoutKpiInput[]
    createMany?: KpiTargetCreateManyKpiInputEnvelope
    connect?: KpiTargetWhereUniqueInput | KpiTargetWhereUniqueInput[]
  }

  export type KpiResultUncheckedCreateNestedManyWithoutKpiInput = {
    create?: XOR<KpiResultCreateWithoutKpiInput, KpiResultUncheckedCreateWithoutKpiInput> | KpiResultCreateWithoutKpiInput[] | KpiResultUncheckedCreateWithoutKpiInput[]
    connectOrCreate?: KpiResultCreateOrConnectWithoutKpiInput | KpiResultCreateOrConnectWithoutKpiInput[]
    createMany?: KpiResultCreateManyKpiInputEnvelope
    connect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type KpiCategoryUpdateOneRequiredWithoutKpisNestedInput = {
    create?: XOR<KpiCategoryCreateWithoutKpisInput, KpiCategoryUncheckedCreateWithoutKpisInput>
    connectOrCreate?: KpiCategoryCreateOrConnectWithoutKpisInput
    upsert?: KpiCategoryUpsertWithoutKpisInput
    connect?: KpiCategoryWhereUniqueInput
    update?: XOR<XOR<KpiCategoryUpdateToOneWithWhereWithoutKpisInput, KpiCategoryUpdateWithoutKpisInput>, KpiCategoryUncheckedUpdateWithoutKpisInput>
  }

  export type DepartmentUpdateOneWithoutKpisNestedInput = {
    create?: XOR<DepartmentCreateWithoutKpisInput, DepartmentUncheckedCreateWithoutKpisInput>
    connectOrCreate?: DepartmentCreateOrConnectWithoutKpisInput
    upsert?: DepartmentUpsertWithoutKpisInput
    disconnect?: DepartmentWhereInput | boolean
    delete?: DepartmentWhereInput | boolean
    connect?: DepartmentWhereUniqueInput
    update?: XOR<XOR<DepartmentUpdateToOneWithWhereWithoutKpisInput, DepartmentUpdateWithoutKpisInput>, DepartmentUncheckedUpdateWithoutKpisInput>
  }

  export type KpiTargetUpdateManyWithoutKpiNestedInput = {
    create?: XOR<KpiTargetCreateWithoutKpiInput, KpiTargetUncheckedCreateWithoutKpiInput> | KpiTargetCreateWithoutKpiInput[] | KpiTargetUncheckedCreateWithoutKpiInput[]
    connectOrCreate?: KpiTargetCreateOrConnectWithoutKpiInput | KpiTargetCreateOrConnectWithoutKpiInput[]
    upsert?: KpiTargetUpsertWithWhereUniqueWithoutKpiInput | KpiTargetUpsertWithWhereUniqueWithoutKpiInput[]
    createMany?: KpiTargetCreateManyKpiInputEnvelope
    set?: KpiTargetWhereUniqueInput | KpiTargetWhereUniqueInput[]
    disconnect?: KpiTargetWhereUniqueInput | KpiTargetWhereUniqueInput[]
    delete?: KpiTargetWhereUniqueInput | KpiTargetWhereUniqueInput[]
    connect?: KpiTargetWhereUniqueInput | KpiTargetWhereUniqueInput[]
    update?: KpiTargetUpdateWithWhereUniqueWithoutKpiInput | KpiTargetUpdateWithWhereUniqueWithoutKpiInput[]
    updateMany?: KpiTargetUpdateManyWithWhereWithoutKpiInput | KpiTargetUpdateManyWithWhereWithoutKpiInput[]
    deleteMany?: KpiTargetScalarWhereInput | KpiTargetScalarWhereInput[]
  }

  export type KpiResultUpdateManyWithoutKpiNestedInput = {
    create?: XOR<KpiResultCreateWithoutKpiInput, KpiResultUncheckedCreateWithoutKpiInput> | KpiResultCreateWithoutKpiInput[] | KpiResultUncheckedCreateWithoutKpiInput[]
    connectOrCreate?: KpiResultCreateOrConnectWithoutKpiInput | KpiResultCreateOrConnectWithoutKpiInput[]
    upsert?: KpiResultUpsertWithWhereUniqueWithoutKpiInput | KpiResultUpsertWithWhereUniqueWithoutKpiInput[]
    createMany?: KpiResultCreateManyKpiInputEnvelope
    set?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    disconnect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    delete?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    connect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    update?: KpiResultUpdateWithWhereUniqueWithoutKpiInput | KpiResultUpdateWithWhereUniqueWithoutKpiInput[]
    updateMany?: KpiResultUpdateManyWithWhereWithoutKpiInput | KpiResultUpdateManyWithWhereWithoutKpiInput[]
    deleteMany?: KpiResultScalarWhereInput | KpiResultScalarWhereInput[]
  }

  export type KpiTargetUncheckedUpdateManyWithoutKpiNestedInput = {
    create?: XOR<KpiTargetCreateWithoutKpiInput, KpiTargetUncheckedCreateWithoutKpiInput> | KpiTargetCreateWithoutKpiInput[] | KpiTargetUncheckedCreateWithoutKpiInput[]
    connectOrCreate?: KpiTargetCreateOrConnectWithoutKpiInput | KpiTargetCreateOrConnectWithoutKpiInput[]
    upsert?: KpiTargetUpsertWithWhereUniqueWithoutKpiInput | KpiTargetUpsertWithWhereUniqueWithoutKpiInput[]
    createMany?: KpiTargetCreateManyKpiInputEnvelope
    set?: KpiTargetWhereUniqueInput | KpiTargetWhereUniqueInput[]
    disconnect?: KpiTargetWhereUniqueInput | KpiTargetWhereUniqueInput[]
    delete?: KpiTargetWhereUniqueInput | KpiTargetWhereUniqueInput[]
    connect?: KpiTargetWhereUniqueInput | KpiTargetWhereUniqueInput[]
    update?: KpiTargetUpdateWithWhereUniqueWithoutKpiInput | KpiTargetUpdateWithWhereUniqueWithoutKpiInput[]
    updateMany?: KpiTargetUpdateManyWithWhereWithoutKpiInput | KpiTargetUpdateManyWithWhereWithoutKpiInput[]
    deleteMany?: KpiTargetScalarWhereInput | KpiTargetScalarWhereInput[]
  }

  export type KpiResultUncheckedUpdateManyWithoutKpiNestedInput = {
    create?: XOR<KpiResultCreateWithoutKpiInput, KpiResultUncheckedCreateWithoutKpiInput> | KpiResultCreateWithoutKpiInput[] | KpiResultUncheckedCreateWithoutKpiInput[]
    connectOrCreate?: KpiResultCreateOrConnectWithoutKpiInput | KpiResultCreateOrConnectWithoutKpiInput[]
    upsert?: KpiResultUpsertWithWhereUniqueWithoutKpiInput | KpiResultUpsertWithWhereUniqueWithoutKpiInput[]
    createMany?: KpiResultCreateManyKpiInputEnvelope
    set?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    disconnect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    delete?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    connect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    update?: KpiResultUpdateWithWhereUniqueWithoutKpiInput | KpiResultUpdateWithWhereUniqueWithoutKpiInput[]
    updateMany?: KpiResultUpdateManyWithWhereWithoutKpiInput | KpiResultUpdateManyWithWhereWithoutKpiInput[]
    deleteMany?: KpiResultScalarWhereInput | KpiResultScalarWhereInput[]
  }

  export type KpiCreateNestedOneWithoutTargetsInput = {
    create?: XOR<KpiCreateWithoutTargetsInput, KpiUncheckedCreateWithoutTargetsInput>
    connectOrCreate?: KpiCreateOrConnectWithoutTargetsInput
    connect?: KpiWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type KpiUpdateOneRequiredWithoutTargetsNestedInput = {
    create?: XOR<KpiCreateWithoutTargetsInput, KpiUncheckedCreateWithoutTargetsInput>
    connectOrCreate?: KpiCreateOrConnectWithoutTargetsInput
    upsert?: KpiUpsertWithoutTargetsInput
    connect?: KpiWhereUniqueInput
    update?: XOR<XOR<KpiUpdateToOneWithWhereWithoutTargetsInput, KpiUpdateWithoutTargetsInput>, KpiUncheckedUpdateWithoutTargetsInput>
  }

  export type KpiCreateNestedOneWithoutResultsInput = {
    create?: XOR<KpiCreateWithoutResultsInput, KpiUncheckedCreateWithoutResultsInput>
    connectOrCreate?: KpiCreateOrConnectWithoutResultsInput
    connect?: KpiWhereUniqueInput
  }

  export type DepartmentCreateNestedOneWithoutKpiResultsInput = {
    create?: XOR<DepartmentCreateWithoutKpiResultsInput, DepartmentUncheckedCreateWithoutKpiResultsInput>
    connectOrCreate?: DepartmentCreateOrConnectWithoutKpiResultsInput
    connect?: DepartmentWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutSubmittedResultsInput = {
    create?: XOR<UserCreateWithoutSubmittedResultsInput, UserUncheckedCreateWithoutSubmittedResultsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSubmittedResultsInput
    connect?: UserWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutApprovedResultsInput = {
    create?: XOR<UserCreateWithoutApprovedResultsInput, UserUncheckedCreateWithoutApprovedResultsInput>
    connectOrCreate?: UserCreateOrConnectWithoutApprovedResultsInput
    connect?: UserWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type KpiUpdateOneRequiredWithoutResultsNestedInput = {
    create?: XOR<KpiCreateWithoutResultsInput, KpiUncheckedCreateWithoutResultsInput>
    connectOrCreate?: KpiCreateOrConnectWithoutResultsInput
    upsert?: KpiUpsertWithoutResultsInput
    connect?: KpiWhereUniqueInput
    update?: XOR<XOR<KpiUpdateToOneWithWhereWithoutResultsInput, KpiUpdateWithoutResultsInput>, KpiUncheckedUpdateWithoutResultsInput>
  }

  export type DepartmentUpdateOneRequiredWithoutKpiResultsNestedInput = {
    create?: XOR<DepartmentCreateWithoutKpiResultsInput, DepartmentUncheckedCreateWithoutKpiResultsInput>
    connectOrCreate?: DepartmentCreateOrConnectWithoutKpiResultsInput
    upsert?: DepartmentUpsertWithoutKpiResultsInput
    connect?: DepartmentWhereUniqueInput
    update?: XOR<XOR<DepartmentUpdateToOneWithWhereWithoutKpiResultsInput, DepartmentUpdateWithoutKpiResultsInput>, DepartmentUncheckedUpdateWithoutKpiResultsInput>
  }

  export type UserUpdateOneWithoutSubmittedResultsNestedInput = {
    create?: XOR<UserCreateWithoutSubmittedResultsInput, UserUncheckedCreateWithoutSubmittedResultsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSubmittedResultsInput
    upsert?: UserUpsertWithoutSubmittedResultsInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSubmittedResultsInput, UserUpdateWithoutSubmittedResultsInput>, UserUncheckedUpdateWithoutSubmittedResultsInput>
  }

  export type UserUpdateOneWithoutApprovedResultsNestedInput = {
    create?: XOR<UserCreateWithoutApprovedResultsInput, UserUncheckedCreateWithoutApprovedResultsInput>
    connectOrCreate?: UserCreateOrConnectWithoutApprovedResultsInput
    upsert?: UserUpsertWithoutApprovedResultsInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutApprovedResultsInput, UserUpdateWithoutApprovedResultsInput>, UserUncheckedUpdateWithoutApprovedResultsInput>
  }

  export type UserCreateNestedManyWithoutRoleInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutRoleInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type UserUpdateManyWithoutRoleNestedInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutRoleInput | UserUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutRoleInput | UserUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: UserUpdateManyWithWhereWithoutRoleInput | UserUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutRoleNestedInput = {
    create?: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput> | UserCreateWithoutRoleInput[] | UserUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: UserCreateOrConnectWithoutRoleInput | UserCreateOrConnectWithoutRoleInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutRoleInput | UserUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: UserCreateManyRoleInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutRoleInput | UserUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: UserUpdateManyWithWhereWithoutRoleInput | UserUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type HospitalCreateNestedOneWithoutUsersInput = {
    create?: XOR<HospitalCreateWithoutUsersInput, HospitalUncheckedCreateWithoutUsersInput>
    connectOrCreate?: HospitalCreateOrConnectWithoutUsersInput
    connect?: HospitalWhereUniqueInput
  }

  export type DepartmentCreateNestedOneWithoutUsersInput = {
    create?: XOR<DepartmentCreateWithoutUsersInput, DepartmentUncheckedCreateWithoutUsersInput>
    connectOrCreate?: DepartmentCreateOrConnectWithoutUsersInput
    connect?: DepartmentWhereUniqueInput
  }

  export type RoleCreateNestedOneWithoutUsersInput = {
    create?: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
    connectOrCreate?: RoleCreateOrConnectWithoutUsersInput
    connect?: RoleWhereUniqueInput
  }

  export type KpiResultCreateNestedManyWithoutSubmittedByInput = {
    create?: XOR<KpiResultCreateWithoutSubmittedByInput, KpiResultUncheckedCreateWithoutSubmittedByInput> | KpiResultCreateWithoutSubmittedByInput[] | KpiResultUncheckedCreateWithoutSubmittedByInput[]
    connectOrCreate?: KpiResultCreateOrConnectWithoutSubmittedByInput | KpiResultCreateOrConnectWithoutSubmittedByInput[]
    createMany?: KpiResultCreateManySubmittedByInputEnvelope
    connect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
  }

  export type KpiResultCreateNestedManyWithoutApprovedByInput = {
    create?: XOR<KpiResultCreateWithoutApprovedByInput, KpiResultUncheckedCreateWithoutApprovedByInput> | KpiResultCreateWithoutApprovedByInput[] | KpiResultUncheckedCreateWithoutApprovedByInput[]
    connectOrCreate?: KpiResultCreateOrConnectWithoutApprovedByInput | KpiResultCreateOrConnectWithoutApprovedByInput[]
    createMany?: KpiResultCreateManyApprovedByInputEnvelope
    connect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
  }

  export type KpiResultUncheckedCreateNestedManyWithoutSubmittedByInput = {
    create?: XOR<KpiResultCreateWithoutSubmittedByInput, KpiResultUncheckedCreateWithoutSubmittedByInput> | KpiResultCreateWithoutSubmittedByInput[] | KpiResultUncheckedCreateWithoutSubmittedByInput[]
    connectOrCreate?: KpiResultCreateOrConnectWithoutSubmittedByInput | KpiResultCreateOrConnectWithoutSubmittedByInput[]
    createMany?: KpiResultCreateManySubmittedByInputEnvelope
    connect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
  }

  export type KpiResultUncheckedCreateNestedManyWithoutApprovedByInput = {
    create?: XOR<KpiResultCreateWithoutApprovedByInput, KpiResultUncheckedCreateWithoutApprovedByInput> | KpiResultCreateWithoutApprovedByInput[] | KpiResultUncheckedCreateWithoutApprovedByInput[]
    connectOrCreate?: KpiResultCreateOrConnectWithoutApprovedByInput | KpiResultCreateOrConnectWithoutApprovedByInput[]
    createMany?: KpiResultCreateManyApprovedByInputEnvelope
    connect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
  }

  export type HospitalUpdateOneWithoutUsersNestedInput = {
    create?: XOR<HospitalCreateWithoutUsersInput, HospitalUncheckedCreateWithoutUsersInput>
    connectOrCreate?: HospitalCreateOrConnectWithoutUsersInput
    upsert?: HospitalUpsertWithoutUsersInput
    disconnect?: HospitalWhereInput | boolean
    delete?: HospitalWhereInput | boolean
    connect?: HospitalWhereUniqueInput
    update?: XOR<XOR<HospitalUpdateToOneWithWhereWithoutUsersInput, HospitalUpdateWithoutUsersInput>, HospitalUncheckedUpdateWithoutUsersInput>
  }

  export type DepartmentUpdateOneWithoutUsersNestedInput = {
    create?: XOR<DepartmentCreateWithoutUsersInput, DepartmentUncheckedCreateWithoutUsersInput>
    connectOrCreate?: DepartmentCreateOrConnectWithoutUsersInput
    upsert?: DepartmentUpsertWithoutUsersInput
    disconnect?: DepartmentWhereInput | boolean
    delete?: DepartmentWhereInput | boolean
    connect?: DepartmentWhereUniqueInput
    update?: XOR<XOR<DepartmentUpdateToOneWithWhereWithoutUsersInput, DepartmentUpdateWithoutUsersInput>, DepartmentUncheckedUpdateWithoutUsersInput>
  }

  export type RoleUpdateOneRequiredWithoutUsersNestedInput = {
    create?: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
    connectOrCreate?: RoleCreateOrConnectWithoutUsersInput
    upsert?: RoleUpsertWithoutUsersInput
    connect?: RoleWhereUniqueInput
    update?: XOR<XOR<RoleUpdateToOneWithWhereWithoutUsersInput, RoleUpdateWithoutUsersInput>, RoleUncheckedUpdateWithoutUsersInput>
  }

  export type KpiResultUpdateManyWithoutSubmittedByNestedInput = {
    create?: XOR<KpiResultCreateWithoutSubmittedByInput, KpiResultUncheckedCreateWithoutSubmittedByInput> | KpiResultCreateWithoutSubmittedByInput[] | KpiResultUncheckedCreateWithoutSubmittedByInput[]
    connectOrCreate?: KpiResultCreateOrConnectWithoutSubmittedByInput | KpiResultCreateOrConnectWithoutSubmittedByInput[]
    upsert?: KpiResultUpsertWithWhereUniqueWithoutSubmittedByInput | KpiResultUpsertWithWhereUniqueWithoutSubmittedByInput[]
    createMany?: KpiResultCreateManySubmittedByInputEnvelope
    set?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    disconnect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    delete?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    connect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    update?: KpiResultUpdateWithWhereUniqueWithoutSubmittedByInput | KpiResultUpdateWithWhereUniqueWithoutSubmittedByInput[]
    updateMany?: KpiResultUpdateManyWithWhereWithoutSubmittedByInput | KpiResultUpdateManyWithWhereWithoutSubmittedByInput[]
    deleteMany?: KpiResultScalarWhereInput | KpiResultScalarWhereInput[]
  }

  export type KpiResultUpdateManyWithoutApprovedByNestedInput = {
    create?: XOR<KpiResultCreateWithoutApprovedByInput, KpiResultUncheckedCreateWithoutApprovedByInput> | KpiResultCreateWithoutApprovedByInput[] | KpiResultUncheckedCreateWithoutApprovedByInput[]
    connectOrCreate?: KpiResultCreateOrConnectWithoutApprovedByInput | KpiResultCreateOrConnectWithoutApprovedByInput[]
    upsert?: KpiResultUpsertWithWhereUniqueWithoutApprovedByInput | KpiResultUpsertWithWhereUniqueWithoutApprovedByInput[]
    createMany?: KpiResultCreateManyApprovedByInputEnvelope
    set?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    disconnect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    delete?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    connect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    update?: KpiResultUpdateWithWhereUniqueWithoutApprovedByInput | KpiResultUpdateWithWhereUniqueWithoutApprovedByInput[]
    updateMany?: KpiResultUpdateManyWithWhereWithoutApprovedByInput | KpiResultUpdateManyWithWhereWithoutApprovedByInput[]
    deleteMany?: KpiResultScalarWhereInput | KpiResultScalarWhereInput[]
  }

  export type KpiResultUncheckedUpdateManyWithoutSubmittedByNestedInput = {
    create?: XOR<KpiResultCreateWithoutSubmittedByInput, KpiResultUncheckedCreateWithoutSubmittedByInput> | KpiResultCreateWithoutSubmittedByInput[] | KpiResultUncheckedCreateWithoutSubmittedByInput[]
    connectOrCreate?: KpiResultCreateOrConnectWithoutSubmittedByInput | KpiResultCreateOrConnectWithoutSubmittedByInput[]
    upsert?: KpiResultUpsertWithWhereUniqueWithoutSubmittedByInput | KpiResultUpsertWithWhereUniqueWithoutSubmittedByInput[]
    createMany?: KpiResultCreateManySubmittedByInputEnvelope
    set?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    disconnect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    delete?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    connect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    update?: KpiResultUpdateWithWhereUniqueWithoutSubmittedByInput | KpiResultUpdateWithWhereUniqueWithoutSubmittedByInput[]
    updateMany?: KpiResultUpdateManyWithWhereWithoutSubmittedByInput | KpiResultUpdateManyWithWhereWithoutSubmittedByInput[]
    deleteMany?: KpiResultScalarWhereInput | KpiResultScalarWhereInput[]
  }

  export type KpiResultUncheckedUpdateManyWithoutApprovedByNestedInput = {
    create?: XOR<KpiResultCreateWithoutApprovedByInput, KpiResultUncheckedCreateWithoutApprovedByInput> | KpiResultCreateWithoutApprovedByInput[] | KpiResultUncheckedCreateWithoutApprovedByInput[]
    connectOrCreate?: KpiResultCreateOrConnectWithoutApprovedByInput | KpiResultCreateOrConnectWithoutApprovedByInput[]
    upsert?: KpiResultUpsertWithWhereUniqueWithoutApprovedByInput | KpiResultUpsertWithWhereUniqueWithoutApprovedByInput[]
    createMany?: KpiResultCreateManyApprovedByInputEnvelope
    set?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    disconnect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    delete?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    connect?: KpiResultWhereUniqueInput | KpiResultWhereUniqueInput[]
    update?: KpiResultUpdateWithWhereUniqueWithoutApprovedByInput | KpiResultUpdateWithWhereUniqueWithoutApprovedByInput[]
    updateMany?: KpiResultUpdateManyWithWhereWithoutApprovedByInput | KpiResultUpdateManyWithWhereWithoutApprovedByInput[]
    deleteMany?: KpiResultScalarWhereInput | KpiResultScalarWhereInput[]
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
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
    in?: string[] | null
    notIn?: string[] | null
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
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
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
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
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
    in?: string[] | null
    notIn?: string[] | null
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
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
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

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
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

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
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

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type DepartmentCreateWithoutHospitalInput = {
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    parent?: DepartmentCreateNestedOneWithoutChildrenInput
    children?: DepartmentCreateNestedManyWithoutParentInput
    kpis?: KpiCreateNestedManyWithoutDepartmentInput
    users?: UserCreateNestedManyWithoutDepartmentInput
    kpiResults?: KpiResultCreateNestedManyWithoutDepartmentInput
  }

  export type DepartmentUncheckedCreateWithoutHospitalInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    parentId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: DepartmentUncheckedCreateNestedManyWithoutParentInput
    kpis?: KpiUncheckedCreateNestedManyWithoutDepartmentInput
    users?: UserUncheckedCreateNestedManyWithoutDepartmentInput
    kpiResults?: KpiResultUncheckedCreateNestedManyWithoutDepartmentInput
  }

  export type DepartmentCreateOrConnectWithoutHospitalInput = {
    where: DepartmentWhereUniqueInput
    create: XOR<DepartmentCreateWithoutHospitalInput, DepartmentUncheckedCreateWithoutHospitalInput>
  }

  export type DepartmentCreateManyHospitalInputEnvelope = {
    data: DepartmentCreateManyHospitalInput | DepartmentCreateManyHospitalInput[]
  }

  export type UserCreateWithoutHospitalInput = {
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string | null
    position?: string | null
    isActive?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    department?: DepartmentCreateNestedOneWithoutUsersInput
    role: RoleCreateNestedOneWithoutUsersInput
    submittedResults?: KpiResultCreateNestedManyWithoutSubmittedByInput
    approvedResults?: KpiResultCreateNestedManyWithoutApprovedByInput
  }

  export type UserUncheckedCreateWithoutHospitalInput = {
    id?: number
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string | null
    position?: string | null
    departmentId?: number | null
    roleId: number
    isActive?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    submittedResults?: KpiResultUncheckedCreateNestedManyWithoutSubmittedByInput
    approvedResults?: KpiResultUncheckedCreateNestedManyWithoutApprovedByInput
  }

  export type UserCreateOrConnectWithoutHospitalInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutHospitalInput, UserUncheckedCreateWithoutHospitalInput>
  }

  export type UserCreateManyHospitalInputEnvelope = {
    data: UserCreateManyHospitalInput | UserCreateManyHospitalInput[]
  }

  export type DepartmentUpsertWithWhereUniqueWithoutHospitalInput = {
    where: DepartmentWhereUniqueInput
    update: XOR<DepartmentUpdateWithoutHospitalInput, DepartmentUncheckedUpdateWithoutHospitalInput>
    create: XOR<DepartmentCreateWithoutHospitalInput, DepartmentUncheckedCreateWithoutHospitalInput>
  }

  export type DepartmentUpdateWithWhereUniqueWithoutHospitalInput = {
    where: DepartmentWhereUniqueInput
    data: XOR<DepartmentUpdateWithoutHospitalInput, DepartmentUncheckedUpdateWithoutHospitalInput>
  }

  export type DepartmentUpdateManyWithWhereWithoutHospitalInput = {
    where: DepartmentScalarWhereInput
    data: XOR<DepartmentUpdateManyMutationInput, DepartmentUncheckedUpdateManyWithoutHospitalInput>
  }

  export type DepartmentScalarWhereInput = {
    AND?: DepartmentScalarWhereInput | DepartmentScalarWhereInput[]
    OR?: DepartmentScalarWhereInput[]
    NOT?: DepartmentScalarWhereInput | DepartmentScalarWhereInput[]
    id?: IntFilter<"Department"> | number
    code?: StringFilter<"Department"> | string
    name?: StringFilter<"Department"> | string
    nameEn?: StringNullableFilter<"Department"> | string | null
    description?: StringNullableFilter<"Department"> | string | null
    hospitalId?: IntFilter<"Department"> | number
    parentId?: IntNullableFilter<"Department"> | number | null
    createdAt?: DateTimeFilter<"Department"> | Date | string
    updatedAt?: DateTimeFilter<"Department"> | Date | string
  }

  export type UserUpsertWithWhereUniqueWithoutHospitalInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutHospitalInput, UserUncheckedUpdateWithoutHospitalInput>
    create: XOR<UserCreateWithoutHospitalInput, UserUncheckedCreateWithoutHospitalInput>
  }

  export type UserUpdateWithWhereUniqueWithoutHospitalInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutHospitalInput, UserUncheckedUpdateWithoutHospitalInput>
  }

  export type UserUpdateManyWithWhereWithoutHospitalInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutHospitalInput>
  }

  export type UserScalarWhereInput = {
    AND?: UserScalarWhereInput | UserScalarWhereInput[]
    OR?: UserScalarWhereInput[]
    NOT?: UserScalarWhereInput | UserScalarWhereInput[]
    id?: IntFilter<"User"> | number
    employeeId?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    firstName?: StringFilter<"User"> | string
    lastName?: StringFilter<"User"> | string
    phone?: StringNullableFilter<"User"> | string | null
    position?: StringNullableFilter<"User"> | string | null
    hospitalId?: IntNullableFilter<"User"> | number | null
    departmentId?: IntNullableFilter<"User"> | number | null
    roleId?: IntFilter<"User"> | number
    isActive?: BoolFilter<"User"> | boolean
    lastLoginAt?: DateTimeNullableFilter<"User"> | Date | string | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
  }

  export type HospitalCreateWithoutDepartmentsInput = {
    code: string
    name: string
    nameEn?: string | null
    address?: string | null
    phone?: string | null
    email?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: UserCreateNestedManyWithoutHospitalInput
  }

  export type HospitalUncheckedCreateWithoutDepartmentsInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    address?: string | null
    phone?: string | null
    email?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: UserUncheckedCreateNestedManyWithoutHospitalInput
  }

  export type HospitalCreateOrConnectWithoutDepartmentsInput = {
    where: HospitalWhereUniqueInput
    create: XOR<HospitalCreateWithoutDepartmentsInput, HospitalUncheckedCreateWithoutDepartmentsInput>
  }

  export type DepartmentCreateWithoutChildrenInput = {
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    hospital: HospitalCreateNestedOneWithoutDepartmentsInput
    parent?: DepartmentCreateNestedOneWithoutChildrenInput
    kpis?: KpiCreateNestedManyWithoutDepartmentInput
    users?: UserCreateNestedManyWithoutDepartmentInput
    kpiResults?: KpiResultCreateNestedManyWithoutDepartmentInput
  }

  export type DepartmentUncheckedCreateWithoutChildrenInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    hospitalId: number
    parentId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    kpis?: KpiUncheckedCreateNestedManyWithoutDepartmentInput
    users?: UserUncheckedCreateNestedManyWithoutDepartmentInput
    kpiResults?: KpiResultUncheckedCreateNestedManyWithoutDepartmentInput
  }

  export type DepartmentCreateOrConnectWithoutChildrenInput = {
    where: DepartmentWhereUniqueInput
    create: XOR<DepartmentCreateWithoutChildrenInput, DepartmentUncheckedCreateWithoutChildrenInput>
  }

  export type DepartmentCreateWithoutParentInput = {
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    hospital: HospitalCreateNestedOneWithoutDepartmentsInput
    children?: DepartmentCreateNestedManyWithoutParentInput
    kpis?: KpiCreateNestedManyWithoutDepartmentInput
    users?: UserCreateNestedManyWithoutDepartmentInput
    kpiResults?: KpiResultCreateNestedManyWithoutDepartmentInput
  }

  export type DepartmentUncheckedCreateWithoutParentInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    hospitalId: number
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: DepartmentUncheckedCreateNestedManyWithoutParentInput
    kpis?: KpiUncheckedCreateNestedManyWithoutDepartmentInput
    users?: UserUncheckedCreateNestedManyWithoutDepartmentInput
    kpiResults?: KpiResultUncheckedCreateNestedManyWithoutDepartmentInput
  }

  export type DepartmentCreateOrConnectWithoutParentInput = {
    where: DepartmentWhereUniqueInput
    create: XOR<DepartmentCreateWithoutParentInput, DepartmentUncheckedCreateWithoutParentInput>
  }

  export type DepartmentCreateManyParentInputEnvelope = {
    data: DepartmentCreateManyParentInput | DepartmentCreateManyParentInput[]
  }

  export type KpiCreateWithoutDepartmentInput = {
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    formula?: string | null
    unit?: string | null
    dataType?: string
    frequency?: string
    targetDirection?: string
    minValue?: number | null
    maxValue?: number | null
    isActive?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    category: KpiCategoryCreateNestedOneWithoutKpisInput
    targets?: KpiTargetCreateNestedManyWithoutKpiInput
    results?: KpiResultCreateNestedManyWithoutKpiInput
  }

  export type KpiUncheckedCreateWithoutDepartmentInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    formula?: string | null
    unit?: string | null
    dataType?: string
    frequency?: string
    targetDirection?: string
    minValue?: number | null
    maxValue?: number | null
    categoryId: number
    isActive?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    targets?: KpiTargetUncheckedCreateNestedManyWithoutKpiInput
    results?: KpiResultUncheckedCreateNestedManyWithoutKpiInput
  }

  export type KpiCreateOrConnectWithoutDepartmentInput = {
    where: KpiWhereUniqueInput
    create: XOR<KpiCreateWithoutDepartmentInput, KpiUncheckedCreateWithoutDepartmentInput>
  }

  export type KpiCreateManyDepartmentInputEnvelope = {
    data: KpiCreateManyDepartmentInput | KpiCreateManyDepartmentInput[]
  }

  export type UserCreateWithoutDepartmentInput = {
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string | null
    position?: string | null
    isActive?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    hospital?: HospitalCreateNestedOneWithoutUsersInput
    role: RoleCreateNestedOneWithoutUsersInput
    submittedResults?: KpiResultCreateNestedManyWithoutSubmittedByInput
    approvedResults?: KpiResultCreateNestedManyWithoutApprovedByInput
  }

  export type UserUncheckedCreateWithoutDepartmentInput = {
    id?: number
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string | null
    position?: string | null
    hospitalId?: number | null
    roleId: number
    isActive?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    submittedResults?: KpiResultUncheckedCreateNestedManyWithoutSubmittedByInput
    approvedResults?: KpiResultUncheckedCreateNestedManyWithoutApprovedByInput
  }

  export type UserCreateOrConnectWithoutDepartmentInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutDepartmentInput, UserUncheckedCreateWithoutDepartmentInput>
  }

  export type UserCreateManyDepartmentInputEnvelope = {
    data: UserCreateManyDepartmentInput | UserCreateManyDepartmentInput[]
  }

  export type KpiResultCreateWithoutDepartmentInput = {
    fiscalYear: number
    month?: number | null
    quarter?: number | null
    numerator?: number | null
    denominator?: number | null
    actualValue: number
    status?: string
    remarks?: string | null
    submittedAt?: Date | string | null
    approvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    kpi: KpiCreateNestedOneWithoutResultsInput
    submittedBy?: UserCreateNestedOneWithoutSubmittedResultsInput
    approvedBy?: UserCreateNestedOneWithoutApprovedResultsInput
  }

  export type KpiResultUncheckedCreateWithoutDepartmentInput = {
    id?: number
    kpiId: number
    fiscalYear: number
    month?: number | null
    quarter?: number | null
    numerator?: number | null
    denominator?: number | null
    actualValue: number
    status?: string
    remarks?: string | null
    submittedAt?: Date | string | null
    submittedById?: number | null
    approvedAt?: Date | string | null
    approvedById?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiResultCreateOrConnectWithoutDepartmentInput = {
    where: KpiResultWhereUniqueInput
    create: XOR<KpiResultCreateWithoutDepartmentInput, KpiResultUncheckedCreateWithoutDepartmentInput>
  }

  export type KpiResultCreateManyDepartmentInputEnvelope = {
    data: KpiResultCreateManyDepartmentInput | KpiResultCreateManyDepartmentInput[]
  }

  export type HospitalUpsertWithoutDepartmentsInput = {
    update: XOR<HospitalUpdateWithoutDepartmentsInput, HospitalUncheckedUpdateWithoutDepartmentsInput>
    create: XOR<HospitalCreateWithoutDepartmentsInput, HospitalUncheckedCreateWithoutDepartmentsInput>
    where?: HospitalWhereInput
  }

  export type HospitalUpdateToOneWithWhereWithoutDepartmentsInput = {
    where?: HospitalWhereInput
    data: XOR<HospitalUpdateWithoutDepartmentsInput, HospitalUncheckedUpdateWithoutDepartmentsInput>
  }

  export type HospitalUpdateWithoutDepartmentsInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUpdateManyWithoutHospitalNestedInput
  }

  export type HospitalUncheckedUpdateWithoutDepartmentsInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: UserUncheckedUpdateManyWithoutHospitalNestedInput
  }

  export type DepartmentUpsertWithoutChildrenInput = {
    update: XOR<DepartmentUpdateWithoutChildrenInput, DepartmentUncheckedUpdateWithoutChildrenInput>
    create: XOR<DepartmentCreateWithoutChildrenInput, DepartmentUncheckedCreateWithoutChildrenInput>
    where?: DepartmentWhereInput
  }

  export type DepartmentUpdateToOneWithWhereWithoutChildrenInput = {
    where?: DepartmentWhereInput
    data: XOR<DepartmentUpdateWithoutChildrenInput, DepartmentUncheckedUpdateWithoutChildrenInput>
  }

  export type DepartmentUpdateWithoutChildrenInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hospital?: HospitalUpdateOneRequiredWithoutDepartmentsNestedInput
    parent?: DepartmentUpdateOneWithoutChildrenNestedInput
    kpis?: KpiUpdateManyWithoutDepartmentNestedInput
    users?: UserUpdateManyWithoutDepartmentNestedInput
    kpiResults?: KpiResultUpdateManyWithoutDepartmentNestedInput
  }

  export type DepartmentUncheckedUpdateWithoutChildrenInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalId?: IntFieldUpdateOperationsInput | number
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    kpis?: KpiUncheckedUpdateManyWithoutDepartmentNestedInput
    users?: UserUncheckedUpdateManyWithoutDepartmentNestedInput
    kpiResults?: KpiResultUncheckedUpdateManyWithoutDepartmentNestedInput
  }

  export type DepartmentUpsertWithWhereUniqueWithoutParentInput = {
    where: DepartmentWhereUniqueInput
    update: XOR<DepartmentUpdateWithoutParentInput, DepartmentUncheckedUpdateWithoutParentInput>
    create: XOR<DepartmentCreateWithoutParentInput, DepartmentUncheckedCreateWithoutParentInput>
  }

  export type DepartmentUpdateWithWhereUniqueWithoutParentInput = {
    where: DepartmentWhereUniqueInput
    data: XOR<DepartmentUpdateWithoutParentInput, DepartmentUncheckedUpdateWithoutParentInput>
  }

  export type DepartmentUpdateManyWithWhereWithoutParentInput = {
    where: DepartmentScalarWhereInput
    data: XOR<DepartmentUpdateManyMutationInput, DepartmentUncheckedUpdateManyWithoutParentInput>
  }

  export type KpiUpsertWithWhereUniqueWithoutDepartmentInput = {
    where: KpiWhereUniqueInput
    update: XOR<KpiUpdateWithoutDepartmentInput, KpiUncheckedUpdateWithoutDepartmentInput>
    create: XOR<KpiCreateWithoutDepartmentInput, KpiUncheckedCreateWithoutDepartmentInput>
  }

  export type KpiUpdateWithWhereUniqueWithoutDepartmentInput = {
    where: KpiWhereUniqueInput
    data: XOR<KpiUpdateWithoutDepartmentInput, KpiUncheckedUpdateWithoutDepartmentInput>
  }

  export type KpiUpdateManyWithWhereWithoutDepartmentInput = {
    where: KpiScalarWhereInput
    data: XOR<KpiUpdateManyMutationInput, KpiUncheckedUpdateManyWithoutDepartmentInput>
  }

  export type KpiScalarWhereInput = {
    AND?: KpiScalarWhereInput | KpiScalarWhereInput[]
    OR?: KpiScalarWhereInput[]
    NOT?: KpiScalarWhereInput | KpiScalarWhereInput[]
    id?: IntFilter<"Kpi"> | number
    code?: StringFilter<"Kpi"> | string
    name?: StringFilter<"Kpi"> | string
    nameEn?: StringNullableFilter<"Kpi"> | string | null
    description?: StringNullableFilter<"Kpi"> | string | null
    formula?: StringNullableFilter<"Kpi"> | string | null
    unit?: StringNullableFilter<"Kpi"> | string | null
    dataType?: StringFilter<"Kpi"> | string
    frequency?: StringFilter<"Kpi"> | string
    targetDirection?: StringFilter<"Kpi"> | string
    minValue?: FloatNullableFilter<"Kpi"> | number | null
    maxValue?: FloatNullableFilter<"Kpi"> | number | null
    categoryId?: IntFilter<"Kpi"> | number
    departmentId?: IntNullableFilter<"Kpi"> | number | null
    isActive?: BoolFilter<"Kpi"> | boolean
    sortOrder?: IntFilter<"Kpi"> | number
    createdAt?: DateTimeFilter<"Kpi"> | Date | string
    updatedAt?: DateTimeFilter<"Kpi"> | Date | string
  }

  export type UserUpsertWithWhereUniqueWithoutDepartmentInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutDepartmentInput, UserUncheckedUpdateWithoutDepartmentInput>
    create: XOR<UserCreateWithoutDepartmentInput, UserUncheckedCreateWithoutDepartmentInput>
  }

  export type UserUpdateWithWhereUniqueWithoutDepartmentInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutDepartmentInput, UserUncheckedUpdateWithoutDepartmentInput>
  }

  export type UserUpdateManyWithWhereWithoutDepartmentInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutDepartmentInput>
  }

  export type KpiResultUpsertWithWhereUniqueWithoutDepartmentInput = {
    where: KpiResultWhereUniqueInput
    update: XOR<KpiResultUpdateWithoutDepartmentInput, KpiResultUncheckedUpdateWithoutDepartmentInput>
    create: XOR<KpiResultCreateWithoutDepartmentInput, KpiResultUncheckedCreateWithoutDepartmentInput>
  }

  export type KpiResultUpdateWithWhereUniqueWithoutDepartmentInput = {
    where: KpiResultWhereUniqueInput
    data: XOR<KpiResultUpdateWithoutDepartmentInput, KpiResultUncheckedUpdateWithoutDepartmentInput>
  }

  export type KpiResultUpdateManyWithWhereWithoutDepartmentInput = {
    where: KpiResultScalarWhereInput
    data: XOR<KpiResultUpdateManyMutationInput, KpiResultUncheckedUpdateManyWithoutDepartmentInput>
  }

  export type KpiResultScalarWhereInput = {
    AND?: KpiResultScalarWhereInput | KpiResultScalarWhereInput[]
    OR?: KpiResultScalarWhereInput[]
    NOT?: KpiResultScalarWhereInput | KpiResultScalarWhereInput[]
    id?: IntFilter<"KpiResult"> | number
    kpiId?: IntFilter<"KpiResult"> | number
    departmentId?: IntFilter<"KpiResult"> | number
    fiscalYear?: IntFilter<"KpiResult"> | number
    month?: IntNullableFilter<"KpiResult"> | number | null
    quarter?: IntNullableFilter<"KpiResult"> | number | null
    numerator?: FloatNullableFilter<"KpiResult"> | number | null
    denominator?: FloatNullableFilter<"KpiResult"> | number | null
    actualValue?: FloatFilter<"KpiResult"> | number
    status?: StringFilter<"KpiResult"> | string
    remarks?: StringNullableFilter<"KpiResult"> | string | null
    submittedAt?: DateTimeNullableFilter<"KpiResult"> | Date | string | null
    submittedById?: IntNullableFilter<"KpiResult"> | number | null
    approvedAt?: DateTimeNullableFilter<"KpiResult"> | Date | string | null
    approvedById?: IntNullableFilter<"KpiResult"> | number | null
    createdAt?: DateTimeFilter<"KpiResult"> | Date | string
    updatedAt?: DateTimeFilter<"KpiResult"> | Date | string
  }

  export type KpiCreateWithoutCategoryInput = {
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    formula?: string | null
    unit?: string | null
    dataType?: string
    frequency?: string
    targetDirection?: string
    minValue?: number | null
    maxValue?: number | null
    isActive?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    department?: DepartmentCreateNestedOneWithoutKpisInput
    targets?: KpiTargetCreateNestedManyWithoutKpiInput
    results?: KpiResultCreateNestedManyWithoutKpiInput
  }

  export type KpiUncheckedCreateWithoutCategoryInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    formula?: string | null
    unit?: string | null
    dataType?: string
    frequency?: string
    targetDirection?: string
    minValue?: number | null
    maxValue?: number | null
    departmentId?: number | null
    isActive?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    targets?: KpiTargetUncheckedCreateNestedManyWithoutKpiInput
    results?: KpiResultUncheckedCreateNestedManyWithoutKpiInput
  }

  export type KpiCreateOrConnectWithoutCategoryInput = {
    where: KpiWhereUniqueInput
    create: XOR<KpiCreateWithoutCategoryInput, KpiUncheckedCreateWithoutCategoryInput>
  }

  export type KpiCreateManyCategoryInputEnvelope = {
    data: KpiCreateManyCategoryInput | KpiCreateManyCategoryInput[]
  }

  export type KpiUpsertWithWhereUniqueWithoutCategoryInput = {
    where: KpiWhereUniqueInput
    update: XOR<KpiUpdateWithoutCategoryInput, KpiUncheckedUpdateWithoutCategoryInput>
    create: XOR<KpiCreateWithoutCategoryInput, KpiUncheckedCreateWithoutCategoryInput>
  }

  export type KpiUpdateWithWhereUniqueWithoutCategoryInput = {
    where: KpiWhereUniqueInput
    data: XOR<KpiUpdateWithoutCategoryInput, KpiUncheckedUpdateWithoutCategoryInput>
  }

  export type KpiUpdateManyWithWhereWithoutCategoryInput = {
    where: KpiScalarWhereInput
    data: XOR<KpiUpdateManyMutationInput, KpiUncheckedUpdateManyWithoutCategoryInput>
  }

  export type KpiCategoryCreateWithoutKpisInput = {
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    sortOrder?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiCategoryUncheckedCreateWithoutKpisInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    sortOrder?: number
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiCategoryCreateOrConnectWithoutKpisInput = {
    where: KpiCategoryWhereUniqueInput
    create: XOR<KpiCategoryCreateWithoutKpisInput, KpiCategoryUncheckedCreateWithoutKpisInput>
  }

  export type DepartmentCreateWithoutKpisInput = {
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    hospital: HospitalCreateNestedOneWithoutDepartmentsInput
    parent?: DepartmentCreateNestedOneWithoutChildrenInput
    children?: DepartmentCreateNestedManyWithoutParentInput
    users?: UserCreateNestedManyWithoutDepartmentInput
    kpiResults?: KpiResultCreateNestedManyWithoutDepartmentInput
  }

  export type DepartmentUncheckedCreateWithoutKpisInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    hospitalId: number
    parentId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: DepartmentUncheckedCreateNestedManyWithoutParentInput
    users?: UserUncheckedCreateNestedManyWithoutDepartmentInput
    kpiResults?: KpiResultUncheckedCreateNestedManyWithoutDepartmentInput
  }

  export type DepartmentCreateOrConnectWithoutKpisInput = {
    where: DepartmentWhereUniqueInput
    create: XOR<DepartmentCreateWithoutKpisInput, DepartmentUncheckedCreateWithoutKpisInput>
  }

  export type KpiTargetCreateWithoutKpiInput = {
    fiscalYear: number
    targetValue: number
    minValue?: number | null
    maxValue?: number | null
    greenValue?: number | null
    yellowValue?: number | null
    redValue?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiTargetUncheckedCreateWithoutKpiInput = {
    id?: number
    fiscalYear: number
    targetValue: number
    minValue?: number | null
    maxValue?: number | null
    greenValue?: number | null
    yellowValue?: number | null
    redValue?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiTargetCreateOrConnectWithoutKpiInput = {
    where: KpiTargetWhereUniqueInput
    create: XOR<KpiTargetCreateWithoutKpiInput, KpiTargetUncheckedCreateWithoutKpiInput>
  }

  export type KpiTargetCreateManyKpiInputEnvelope = {
    data: KpiTargetCreateManyKpiInput | KpiTargetCreateManyKpiInput[]
  }

  export type KpiResultCreateWithoutKpiInput = {
    fiscalYear: number
    month?: number | null
    quarter?: number | null
    numerator?: number | null
    denominator?: number | null
    actualValue: number
    status?: string
    remarks?: string | null
    submittedAt?: Date | string | null
    approvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    department: DepartmentCreateNestedOneWithoutKpiResultsInput
    submittedBy?: UserCreateNestedOneWithoutSubmittedResultsInput
    approvedBy?: UserCreateNestedOneWithoutApprovedResultsInput
  }

  export type KpiResultUncheckedCreateWithoutKpiInput = {
    id?: number
    departmentId: number
    fiscalYear: number
    month?: number | null
    quarter?: number | null
    numerator?: number | null
    denominator?: number | null
    actualValue: number
    status?: string
    remarks?: string | null
    submittedAt?: Date | string | null
    submittedById?: number | null
    approvedAt?: Date | string | null
    approvedById?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiResultCreateOrConnectWithoutKpiInput = {
    where: KpiResultWhereUniqueInput
    create: XOR<KpiResultCreateWithoutKpiInput, KpiResultUncheckedCreateWithoutKpiInput>
  }

  export type KpiResultCreateManyKpiInputEnvelope = {
    data: KpiResultCreateManyKpiInput | KpiResultCreateManyKpiInput[]
  }

  export type KpiCategoryUpsertWithoutKpisInput = {
    update: XOR<KpiCategoryUpdateWithoutKpisInput, KpiCategoryUncheckedUpdateWithoutKpisInput>
    create: XOR<KpiCategoryCreateWithoutKpisInput, KpiCategoryUncheckedCreateWithoutKpisInput>
    where?: KpiCategoryWhereInput
  }

  export type KpiCategoryUpdateToOneWithWhereWithoutKpisInput = {
    where?: KpiCategoryWhereInput
    data: XOR<KpiCategoryUpdateWithoutKpisInput, KpiCategoryUncheckedUpdateWithoutKpisInput>
  }

  export type KpiCategoryUpdateWithoutKpisInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    sortOrder?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiCategoryUncheckedUpdateWithoutKpisInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    sortOrder?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DepartmentUpsertWithoutKpisInput = {
    update: XOR<DepartmentUpdateWithoutKpisInput, DepartmentUncheckedUpdateWithoutKpisInput>
    create: XOR<DepartmentCreateWithoutKpisInput, DepartmentUncheckedCreateWithoutKpisInput>
    where?: DepartmentWhereInput
  }

  export type DepartmentUpdateToOneWithWhereWithoutKpisInput = {
    where?: DepartmentWhereInput
    data: XOR<DepartmentUpdateWithoutKpisInput, DepartmentUncheckedUpdateWithoutKpisInput>
  }

  export type DepartmentUpdateWithoutKpisInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hospital?: HospitalUpdateOneRequiredWithoutDepartmentsNestedInput
    parent?: DepartmentUpdateOneWithoutChildrenNestedInput
    children?: DepartmentUpdateManyWithoutParentNestedInput
    users?: UserUpdateManyWithoutDepartmentNestedInput
    kpiResults?: KpiResultUpdateManyWithoutDepartmentNestedInput
  }

  export type DepartmentUncheckedUpdateWithoutKpisInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalId?: IntFieldUpdateOperationsInput | number
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: DepartmentUncheckedUpdateManyWithoutParentNestedInput
    users?: UserUncheckedUpdateManyWithoutDepartmentNestedInput
    kpiResults?: KpiResultUncheckedUpdateManyWithoutDepartmentNestedInput
  }

  export type KpiTargetUpsertWithWhereUniqueWithoutKpiInput = {
    where: KpiTargetWhereUniqueInput
    update: XOR<KpiTargetUpdateWithoutKpiInput, KpiTargetUncheckedUpdateWithoutKpiInput>
    create: XOR<KpiTargetCreateWithoutKpiInput, KpiTargetUncheckedCreateWithoutKpiInput>
  }

  export type KpiTargetUpdateWithWhereUniqueWithoutKpiInput = {
    where: KpiTargetWhereUniqueInput
    data: XOR<KpiTargetUpdateWithoutKpiInput, KpiTargetUncheckedUpdateWithoutKpiInput>
  }

  export type KpiTargetUpdateManyWithWhereWithoutKpiInput = {
    where: KpiTargetScalarWhereInput
    data: XOR<KpiTargetUpdateManyMutationInput, KpiTargetUncheckedUpdateManyWithoutKpiInput>
  }

  export type KpiTargetScalarWhereInput = {
    AND?: KpiTargetScalarWhereInput | KpiTargetScalarWhereInput[]
    OR?: KpiTargetScalarWhereInput[]
    NOT?: KpiTargetScalarWhereInput | KpiTargetScalarWhereInput[]
    id?: IntFilter<"KpiTarget"> | number
    kpiId?: IntFilter<"KpiTarget"> | number
    fiscalYear?: IntFilter<"KpiTarget"> | number
    targetValue?: FloatFilter<"KpiTarget"> | number
    minValue?: FloatNullableFilter<"KpiTarget"> | number | null
    maxValue?: FloatNullableFilter<"KpiTarget"> | number | null
    greenValue?: FloatNullableFilter<"KpiTarget"> | number | null
    yellowValue?: FloatNullableFilter<"KpiTarget"> | number | null
    redValue?: FloatNullableFilter<"KpiTarget"> | number | null
    createdAt?: DateTimeFilter<"KpiTarget"> | Date | string
    updatedAt?: DateTimeFilter<"KpiTarget"> | Date | string
  }

  export type KpiResultUpsertWithWhereUniqueWithoutKpiInput = {
    where: KpiResultWhereUniqueInput
    update: XOR<KpiResultUpdateWithoutKpiInput, KpiResultUncheckedUpdateWithoutKpiInput>
    create: XOR<KpiResultCreateWithoutKpiInput, KpiResultUncheckedCreateWithoutKpiInput>
  }

  export type KpiResultUpdateWithWhereUniqueWithoutKpiInput = {
    where: KpiResultWhereUniqueInput
    data: XOR<KpiResultUpdateWithoutKpiInput, KpiResultUncheckedUpdateWithoutKpiInput>
  }

  export type KpiResultUpdateManyWithWhereWithoutKpiInput = {
    where: KpiResultScalarWhereInput
    data: XOR<KpiResultUpdateManyMutationInput, KpiResultUncheckedUpdateManyWithoutKpiInput>
  }

  export type KpiCreateWithoutTargetsInput = {
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    formula?: string | null
    unit?: string | null
    dataType?: string
    frequency?: string
    targetDirection?: string
    minValue?: number | null
    maxValue?: number | null
    isActive?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    category: KpiCategoryCreateNestedOneWithoutKpisInput
    department?: DepartmentCreateNestedOneWithoutKpisInput
    results?: KpiResultCreateNestedManyWithoutKpiInput
  }

  export type KpiUncheckedCreateWithoutTargetsInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    formula?: string | null
    unit?: string | null
    dataType?: string
    frequency?: string
    targetDirection?: string
    minValue?: number | null
    maxValue?: number | null
    categoryId: number
    departmentId?: number | null
    isActive?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    results?: KpiResultUncheckedCreateNestedManyWithoutKpiInput
  }

  export type KpiCreateOrConnectWithoutTargetsInput = {
    where: KpiWhereUniqueInput
    create: XOR<KpiCreateWithoutTargetsInput, KpiUncheckedCreateWithoutTargetsInput>
  }

  export type KpiUpsertWithoutTargetsInput = {
    update: XOR<KpiUpdateWithoutTargetsInput, KpiUncheckedUpdateWithoutTargetsInput>
    create: XOR<KpiCreateWithoutTargetsInput, KpiUncheckedCreateWithoutTargetsInput>
    where?: KpiWhereInput
  }

  export type KpiUpdateToOneWithWhereWithoutTargetsInput = {
    where?: KpiWhereInput
    data: XOR<KpiUpdateWithoutTargetsInput, KpiUncheckedUpdateWithoutTargetsInput>
  }

  export type KpiUpdateWithoutTargetsInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    formula?: NullableStringFieldUpdateOperationsInput | string | null
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    dataType?: StringFieldUpdateOperationsInput | string
    frequency?: StringFieldUpdateOperationsInput | string
    targetDirection?: StringFieldUpdateOperationsInput | string
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: KpiCategoryUpdateOneRequiredWithoutKpisNestedInput
    department?: DepartmentUpdateOneWithoutKpisNestedInput
    results?: KpiResultUpdateManyWithoutKpiNestedInput
  }

  export type KpiUncheckedUpdateWithoutTargetsInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    formula?: NullableStringFieldUpdateOperationsInput | string | null
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    dataType?: StringFieldUpdateOperationsInput | string
    frequency?: StringFieldUpdateOperationsInput | string
    targetDirection?: StringFieldUpdateOperationsInput | string
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    categoryId?: IntFieldUpdateOperationsInput | number
    departmentId?: NullableIntFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    results?: KpiResultUncheckedUpdateManyWithoutKpiNestedInput
  }

  export type KpiCreateWithoutResultsInput = {
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    formula?: string | null
    unit?: string | null
    dataType?: string
    frequency?: string
    targetDirection?: string
    minValue?: number | null
    maxValue?: number | null
    isActive?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    category: KpiCategoryCreateNestedOneWithoutKpisInput
    department?: DepartmentCreateNestedOneWithoutKpisInput
    targets?: KpiTargetCreateNestedManyWithoutKpiInput
  }

  export type KpiUncheckedCreateWithoutResultsInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    formula?: string | null
    unit?: string | null
    dataType?: string
    frequency?: string
    targetDirection?: string
    minValue?: number | null
    maxValue?: number | null
    categoryId: number
    departmentId?: number | null
    isActive?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    targets?: KpiTargetUncheckedCreateNestedManyWithoutKpiInput
  }

  export type KpiCreateOrConnectWithoutResultsInput = {
    where: KpiWhereUniqueInput
    create: XOR<KpiCreateWithoutResultsInput, KpiUncheckedCreateWithoutResultsInput>
  }

  export type DepartmentCreateWithoutKpiResultsInput = {
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    hospital: HospitalCreateNestedOneWithoutDepartmentsInput
    parent?: DepartmentCreateNestedOneWithoutChildrenInput
    children?: DepartmentCreateNestedManyWithoutParentInput
    kpis?: KpiCreateNestedManyWithoutDepartmentInput
    users?: UserCreateNestedManyWithoutDepartmentInput
  }

  export type DepartmentUncheckedCreateWithoutKpiResultsInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    hospitalId: number
    parentId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: DepartmentUncheckedCreateNestedManyWithoutParentInput
    kpis?: KpiUncheckedCreateNestedManyWithoutDepartmentInput
    users?: UserUncheckedCreateNestedManyWithoutDepartmentInput
  }

  export type DepartmentCreateOrConnectWithoutKpiResultsInput = {
    where: DepartmentWhereUniqueInput
    create: XOR<DepartmentCreateWithoutKpiResultsInput, DepartmentUncheckedCreateWithoutKpiResultsInput>
  }

  export type UserCreateWithoutSubmittedResultsInput = {
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string | null
    position?: string | null
    isActive?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    hospital?: HospitalCreateNestedOneWithoutUsersInput
    department?: DepartmentCreateNestedOneWithoutUsersInput
    role: RoleCreateNestedOneWithoutUsersInput
    approvedResults?: KpiResultCreateNestedManyWithoutApprovedByInput
  }

  export type UserUncheckedCreateWithoutSubmittedResultsInput = {
    id?: number
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string | null
    position?: string | null
    hospitalId?: number | null
    departmentId?: number | null
    roleId: number
    isActive?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    approvedResults?: KpiResultUncheckedCreateNestedManyWithoutApprovedByInput
  }

  export type UserCreateOrConnectWithoutSubmittedResultsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSubmittedResultsInput, UserUncheckedCreateWithoutSubmittedResultsInput>
  }

  export type UserCreateWithoutApprovedResultsInput = {
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string | null
    position?: string | null
    isActive?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    hospital?: HospitalCreateNestedOneWithoutUsersInput
    department?: DepartmentCreateNestedOneWithoutUsersInput
    role: RoleCreateNestedOneWithoutUsersInput
    submittedResults?: KpiResultCreateNestedManyWithoutSubmittedByInput
  }

  export type UserUncheckedCreateWithoutApprovedResultsInput = {
    id?: number
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string | null
    position?: string | null
    hospitalId?: number | null
    departmentId?: number | null
    roleId: number
    isActive?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    submittedResults?: KpiResultUncheckedCreateNestedManyWithoutSubmittedByInput
  }

  export type UserCreateOrConnectWithoutApprovedResultsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutApprovedResultsInput, UserUncheckedCreateWithoutApprovedResultsInput>
  }

  export type KpiUpsertWithoutResultsInput = {
    update: XOR<KpiUpdateWithoutResultsInput, KpiUncheckedUpdateWithoutResultsInput>
    create: XOR<KpiCreateWithoutResultsInput, KpiUncheckedCreateWithoutResultsInput>
    where?: KpiWhereInput
  }

  export type KpiUpdateToOneWithWhereWithoutResultsInput = {
    where?: KpiWhereInput
    data: XOR<KpiUpdateWithoutResultsInput, KpiUncheckedUpdateWithoutResultsInput>
  }

  export type KpiUpdateWithoutResultsInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    formula?: NullableStringFieldUpdateOperationsInput | string | null
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    dataType?: StringFieldUpdateOperationsInput | string
    frequency?: StringFieldUpdateOperationsInput | string
    targetDirection?: StringFieldUpdateOperationsInput | string
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: KpiCategoryUpdateOneRequiredWithoutKpisNestedInput
    department?: DepartmentUpdateOneWithoutKpisNestedInput
    targets?: KpiTargetUpdateManyWithoutKpiNestedInput
  }

  export type KpiUncheckedUpdateWithoutResultsInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    formula?: NullableStringFieldUpdateOperationsInput | string | null
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    dataType?: StringFieldUpdateOperationsInput | string
    frequency?: StringFieldUpdateOperationsInput | string
    targetDirection?: StringFieldUpdateOperationsInput | string
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    categoryId?: IntFieldUpdateOperationsInput | number
    departmentId?: NullableIntFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    targets?: KpiTargetUncheckedUpdateManyWithoutKpiNestedInput
  }

  export type DepartmentUpsertWithoutKpiResultsInput = {
    update: XOR<DepartmentUpdateWithoutKpiResultsInput, DepartmentUncheckedUpdateWithoutKpiResultsInput>
    create: XOR<DepartmentCreateWithoutKpiResultsInput, DepartmentUncheckedCreateWithoutKpiResultsInput>
    where?: DepartmentWhereInput
  }

  export type DepartmentUpdateToOneWithWhereWithoutKpiResultsInput = {
    where?: DepartmentWhereInput
    data: XOR<DepartmentUpdateWithoutKpiResultsInput, DepartmentUncheckedUpdateWithoutKpiResultsInput>
  }

  export type DepartmentUpdateWithoutKpiResultsInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hospital?: HospitalUpdateOneRequiredWithoutDepartmentsNestedInput
    parent?: DepartmentUpdateOneWithoutChildrenNestedInput
    children?: DepartmentUpdateManyWithoutParentNestedInput
    kpis?: KpiUpdateManyWithoutDepartmentNestedInput
    users?: UserUpdateManyWithoutDepartmentNestedInput
  }

  export type DepartmentUncheckedUpdateWithoutKpiResultsInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalId?: IntFieldUpdateOperationsInput | number
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: DepartmentUncheckedUpdateManyWithoutParentNestedInput
    kpis?: KpiUncheckedUpdateManyWithoutDepartmentNestedInput
    users?: UserUncheckedUpdateManyWithoutDepartmentNestedInput
  }

  export type UserUpsertWithoutSubmittedResultsInput = {
    update: XOR<UserUpdateWithoutSubmittedResultsInput, UserUncheckedUpdateWithoutSubmittedResultsInput>
    create: XOR<UserCreateWithoutSubmittedResultsInput, UserUncheckedCreateWithoutSubmittedResultsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSubmittedResultsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSubmittedResultsInput, UserUncheckedUpdateWithoutSubmittedResultsInput>
  }

  export type UserUpdateWithoutSubmittedResultsInput = {
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hospital?: HospitalUpdateOneWithoutUsersNestedInput
    department?: DepartmentUpdateOneWithoutUsersNestedInput
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
    approvedResults?: KpiResultUpdateManyWithoutApprovedByNestedInput
  }

  export type UserUncheckedUpdateWithoutSubmittedResultsInput = {
    id?: IntFieldUpdateOperationsInput | number
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalId?: NullableIntFieldUpdateOperationsInput | number | null
    departmentId?: NullableIntFieldUpdateOperationsInput | number | null
    roleId?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    approvedResults?: KpiResultUncheckedUpdateManyWithoutApprovedByNestedInput
  }

  export type UserUpsertWithoutApprovedResultsInput = {
    update: XOR<UserUpdateWithoutApprovedResultsInput, UserUncheckedUpdateWithoutApprovedResultsInput>
    create: XOR<UserCreateWithoutApprovedResultsInput, UserUncheckedCreateWithoutApprovedResultsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutApprovedResultsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutApprovedResultsInput, UserUncheckedUpdateWithoutApprovedResultsInput>
  }

  export type UserUpdateWithoutApprovedResultsInput = {
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hospital?: HospitalUpdateOneWithoutUsersNestedInput
    department?: DepartmentUpdateOneWithoutUsersNestedInput
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
    submittedResults?: KpiResultUpdateManyWithoutSubmittedByNestedInput
  }

  export type UserUncheckedUpdateWithoutApprovedResultsInput = {
    id?: IntFieldUpdateOperationsInput | number
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalId?: NullableIntFieldUpdateOperationsInput | number | null
    departmentId?: NullableIntFieldUpdateOperationsInput | number | null
    roleId?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    submittedResults?: KpiResultUncheckedUpdateManyWithoutSubmittedByNestedInput
  }

  export type UserCreateWithoutRoleInput = {
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string | null
    position?: string | null
    isActive?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    hospital?: HospitalCreateNestedOneWithoutUsersInput
    department?: DepartmentCreateNestedOneWithoutUsersInput
    submittedResults?: KpiResultCreateNestedManyWithoutSubmittedByInput
    approvedResults?: KpiResultCreateNestedManyWithoutApprovedByInput
  }

  export type UserUncheckedCreateWithoutRoleInput = {
    id?: number
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string | null
    position?: string | null
    hospitalId?: number | null
    departmentId?: number | null
    isActive?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    submittedResults?: KpiResultUncheckedCreateNestedManyWithoutSubmittedByInput
    approvedResults?: KpiResultUncheckedCreateNestedManyWithoutApprovedByInput
  }

  export type UserCreateOrConnectWithoutRoleInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput>
  }

  export type UserCreateManyRoleInputEnvelope = {
    data: UserCreateManyRoleInput | UserCreateManyRoleInput[]
  }

  export type UserUpsertWithWhereUniqueWithoutRoleInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutRoleInput, UserUncheckedUpdateWithoutRoleInput>
    create: XOR<UserCreateWithoutRoleInput, UserUncheckedCreateWithoutRoleInput>
  }

  export type UserUpdateWithWhereUniqueWithoutRoleInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutRoleInput, UserUncheckedUpdateWithoutRoleInput>
  }

  export type UserUpdateManyWithWhereWithoutRoleInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutRoleInput>
  }

  export type HospitalCreateWithoutUsersInput = {
    code: string
    name: string
    nameEn?: string | null
    address?: string | null
    phone?: string | null
    email?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    departments?: DepartmentCreateNestedManyWithoutHospitalInput
  }

  export type HospitalUncheckedCreateWithoutUsersInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    address?: string | null
    phone?: string | null
    email?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    departments?: DepartmentUncheckedCreateNestedManyWithoutHospitalInput
  }

  export type HospitalCreateOrConnectWithoutUsersInput = {
    where: HospitalWhereUniqueInput
    create: XOR<HospitalCreateWithoutUsersInput, HospitalUncheckedCreateWithoutUsersInput>
  }

  export type DepartmentCreateWithoutUsersInput = {
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    hospital: HospitalCreateNestedOneWithoutDepartmentsInput
    parent?: DepartmentCreateNestedOneWithoutChildrenInput
    children?: DepartmentCreateNestedManyWithoutParentInput
    kpis?: KpiCreateNestedManyWithoutDepartmentInput
    kpiResults?: KpiResultCreateNestedManyWithoutDepartmentInput
  }

  export type DepartmentUncheckedCreateWithoutUsersInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    hospitalId: number
    parentId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    children?: DepartmentUncheckedCreateNestedManyWithoutParentInput
    kpis?: KpiUncheckedCreateNestedManyWithoutDepartmentInput
    kpiResults?: KpiResultUncheckedCreateNestedManyWithoutDepartmentInput
  }

  export type DepartmentCreateOrConnectWithoutUsersInput = {
    where: DepartmentWhereUniqueInput
    create: XOR<DepartmentCreateWithoutUsersInput, DepartmentUncheckedCreateWithoutUsersInput>
  }

  export type RoleCreateWithoutUsersInput = {
    code: string
    name: string
    description?: string | null
    permissions?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RoleUncheckedCreateWithoutUsersInput = {
    id?: number
    code: string
    name: string
    description?: string | null
    permissions?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RoleCreateOrConnectWithoutUsersInput = {
    where: RoleWhereUniqueInput
    create: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
  }

  export type KpiResultCreateWithoutSubmittedByInput = {
    fiscalYear: number
    month?: number | null
    quarter?: number | null
    numerator?: number | null
    denominator?: number | null
    actualValue: number
    status?: string
    remarks?: string | null
    submittedAt?: Date | string | null
    approvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    kpi: KpiCreateNestedOneWithoutResultsInput
    department: DepartmentCreateNestedOneWithoutKpiResultsInput
    approvedBy?: UserCreateNestedOneWithoutApprovedResultsInput
  }

  export type KpiResultUncheckedCreateWithoutSubmittedByInput = {
    id?: number
    kpiId: number
    departmentId: number
    fiscalYear: number
    month?: number | null
    quarter?: number | null
    numerator?: number | null
    denominator?: number | null
    actualValue: number
    status?: string
    remarks?: string | null
    submittedAt?: Date | string | null
    approvedAt?: Date | string | null
    approvedById?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiResultCreateOrConnectWithoutSubmittedByInput = {
    where: KpiResultWhereUniqueInput
    create: XOR<KpiResultCreateWithoutSubmittedByInput, KpiResultUncheckedCreateWithoutSubmittedByInput>
  }

  export type KpiResultCreateManySubmittedByInputEnvelope = {
    data: KpiResultCreateManySubmittedByInput | KpiResultCreateManySubmittedByInput[]
  }

  export type KpiResultCreateWithoutApprovedByInput = {
    fiscalYear: number
    month?: number | null
    quarter?: number | null
    numerator?: number | null
    denominator?: number | null
    actualValue: number
    status?: string
    remarks?: string | null
    submittedAt?: Date | string | null
    approvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    kpi: KpiCreateNestedOneWithoutResultsInput
    department: DepartmentCreateNestedOneWithoutKpiResultsInput
    submittedBy?: UserCreateNestedOneWithoutSubmittedResultsInput
  }

  export type KpiResultUncheckedCreateWithoutApprovedByInput = {
    id?: number
    kpiId: number
    departmentId: number
    fiscalYear: number
    month?: number | null
    quarter?: number | null
    numerator?: number | null
    denominator?: number | null
    actualValue: number
    status?: string
    remarks?: string | null
    submittedAt?: Date | string | null
    submittedById?: number | null
    approvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiResultCreateOrConnectWithoutApprovedByInput = {
    where: KpiResultWhereUniqueInput
    create: XOR<KpiResultCreateWithoutApprovedByInput, KpiResultUncheckedCreateWithoutApprovedByInput>
  }

  export type KpiResultCreateManyApprovedByInputEnvelope = {
    data: KpiResultCreateManyApprovedByInput | KpiResultCreateManyApprovedByInput[]
  }

  export type HospitalUpsertWithoutUsersInput = {
    update: XOR<HospitalUpdateWithoutUsersInput, HospitalUncheckedUpdateWithoutUsersInput>
    create: XOR<HospitalCreateWithoutUsersInput, HospitalUncheckedCreateWithoutUsersInput>
    where?: HospitalWhereInput
  }

  export type HospitalUpdateToOneWithWhereWithoutUsersInput = {
    where?: HospitalWhereInput
    data: XOR<HospitalUpdateWithoutUsersInput, HospitalUncheckedUpdateWithoutUsersInput>
  }

  export type HospitalUpdateWithoutUsersInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    departments?: DepartmentUpdateManyWithoutHospitalNestedInput
  }

  export type HospitalUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    departments?: DepartmentUncheckedUpdateManyWithoutHospitalNestedInput
  }

  export type DepartmentUpsertWithoutUsersInput = {
    update: XOR<DepartmentUpdateWithoutUsersInput, DepartmentUncheckedUpdateWithoutUsersInput>
    create: XOR<DepartmentCreateWithoutUsersInput, DepartmentUncheckedCreateWithoutUsersInput>
    where?: DepartmentWhereInput
  }

  export type DepartmentUpdateToOneWithWhereWithoutUsersInput = {
    where?: DepartmentWhereInput
    data: XOR<DepartmentUpdateWithoutUsersInput, DepartmentUncheckedUpdateWithoutUsersInput>
  }

  export type DepartmentUpdateWithoutUsersInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hospital?: HospitalUpdateOneRequiredWithoutDepartmentsNestedInput
    parent?: DepartmentUpdateOneWithoutChildrenNestedInput
    children?: DepartmentUpdateManyWithoutParentNestedInput
    kpis?: KpiUpdateManyWithoutDepartmentNestedInput
    kpiResults?: KpiResultUpdateManyWithoutDepartmentNestedInput
  }

  export type DepartmentUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalId?: IntFieldUpdateOperationsInput | number
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: DepartmentUncheckedUpdateManyWithoutParentNestedInput
    kpis?: KpiUncheckedUpdateManyWithoutDepartmentNestedInput
    kpiResults?: KpiResultUncheckedUpdateManyWithoutDepartmentNestedInput
  }

  export type RoleUpsertWithoutUsersInput = {
    update: XOR<RoleUpdateWithoutUsersInput, RoleUncheckedUpdateWithoutUsersInput>
    create: XOR<RoleCreateWithoutUsersInput, RoleUncheckedCreateWithoutUsersInput>
    where?: RoleWhereInput
  }

  export type RoleUpdateToOneWithWhereWithoutUsersInput = {
    where?: RoleWhereInput
    data: XOR<RoleUpdateWithoutUsersInput, RoleUncheckedUpdateWithoutUsersInput>
  }

  export type RoleUpdateWithoutUsersInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    permissions?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoleUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    permissions?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiResultUpsertWithWhereUniqueWithoutSubmittedByInput = {
    where: KpiResultWhereUniqueInput
    update: XOR<KpiResultUpdateWithoutSubmittedByInput, KpiResultUncheckedUpdateWithoutSubmittedByInput>
    create: XOR<KpiResultCreateWithoutSubmittedByInput, KpiResultUncheckedCreateWithoutSubmittedByInput>
  }

  export type KpiResultUpdateWithWhereUniqueWithoutSubmittedByInput = {
    where: KpiResultWhereUniqueInput
    data: XOR<KpiResultUpdateWithoutSubmittedByInput, KpiResultUncheckedUpdateWithoutSubmittedByInput>
  }

  export type KpiResultUpdateManyWithWhereWithoutSubmittedByInput = {
    where: KpiResultScalarWhereInput
    data: XOR<KpiResultUpdateManyMutationInput, KpiResultUncheckedUpdateManyWithoutSubmittedByInput>
  }

  export type KpiResultUpsertWithWhereUniqueWithoutApprovedByInput = {
    where: KpiResultWhereUniqueInput
    update: XOR<KpiResultUpdateWithoutApprovedByInput, KpiResultUncheckedUpdateWithoutApprovedByInput>
    create: XOR<KpiResultCreateWithoutApprovedByInput, KpiResultUncheckedCreateWithoutApprovedByInput>
  }

  export type KpiResultUpdateWithWhereUniqueWithoutApprovedByInput = {
    where: KpiResultWhereUniqueInput
    data: XOR<KpiResultUpdateWithoutApprovedByInput, KpiResultUncheckedUpdateWithoutApprovedByInput>
  }

  export type KpiResultUpdateManyWithWhereWithoutApprovedByInput = {
    where: KpiResultScalarWhereInput
    data: XOR<KpiResultUpdateManyMutationInput, KpiResultUncheckedUpdateManyWithoutApprovedByInput>
  }

  export type DepartmentCreateManyHospitalInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    parentId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserCreateManyHospitalInput = {
    id?: number
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string | null
    position?: string | null
    departmentId?: number | null
    roleId: number
    isActive?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DepartmentUpdateWithoutHospitalInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    parent?: DepartmentUpdateOneWithoutChildrenNestedInput
    children?: DepartmentUpdateManyWithoutParentNestedInput
    kpis?: KpiUpdateManyWithoutDepartmentNestedInput
    users?: UserUpdateManyWithoutDepartmentNestedInput
    kpiResults?: KpiResultUpdateManyWithoutDepartmentNestedInput
  }

  export type DepartmentUncheckedUpdateWithoutHospitalInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: DepartmentUncheckedUpdateManyWithoutParentNestedInput
    kpis?: KpiUncheckedUpdateManyWithoutDepartmentNestedInput
    users?: UserUncheckedUpdateManyWithoutDepartmentNestedInput
    kpiResults?: KpiResultUncheckedUpdateManyWithoutDepartmentNestedInput
  }

  export type DepartmentUncheckedUpdateManyWithoutHospitalInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    parentId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpdateWithoutHospitalInput = {
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    department?: DepartmentUpdateOneWithoutUsersNestedInput
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
    submittedResults?: KpiResultUpdateManyWithoutSubmittedByNestedInput
    approvedResults?: KpiResultUpdateManyWithoutApprovedByNestedInput
  }

  export type UserUncheckedUpdateWithoutHospitalInput = {
    id?: IntFieldUpdateOperationsInput | number
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    departmentId?: NullableIntFieldUpdateOperationsInput | number | null
    roleId?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    submittedResults?: KpiResultUncheckedUpdateManyWithoutSubmittedByNestedInput
    approvedResults?: KpiResultUncheckedUpdateManyWithoutApprovedByNestedInput
  }

  export type UserUncheckedUpdateManyWithoutHospitalInput = {
    id?: IntFieldUpdateOperationsInput | number
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    departmentId?: NullableIntFieldUpdateOperationsInput | number | null
    roleId?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DepartmentCreateManyParentInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    hospitalId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiCreateManyDepartmentInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    formula?: string | null
    unit?: string | null
    dataType?: string
    frequency?: string
    targetDirection?: string
    minValue?: number | null
    maxValue?: number | null
    categoryId: number
    isActive?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserCreateManyDepartmentInput = {
    id?: number
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string | null
    position?: string | null
    hospitalId?: number | null
    roleId: number
    isActive?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiResultCreateManyDepartmentInput = {
    id?: number
    kpiId: number
    fiscalYear: number
    month?: number | null
    quarter?: number | null
    numerator?: number | null
    denominator?: number | null
    actualValue: number
    status?: string
    remarks?: string | null
    submittedAt?: Date | string | null
    submittedById?: number | null
    approvedAt?: Date | string | null
    approvedById?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DepartmentUpdateWithoutParentInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hospital?: HospitalUpdateOneRequiredWithoutDepartmentsNestedInput
    children?: DepartmentUpdateManyWithoutParentNestedInput
    kpis?: KpiUpdateManyWithoutDepartmentNestedInput
    users?: UserUpdateManyWithoutDepartmentNestedInput
    kpiResults?: KpiResultUpdateManyWithoutDepartmentNestedInput
  }

  export type DepartmentUncheckedUpdateWithoutParentInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: DepartmentUncheckedUpdateManyWithoutParentNestedInput
    kpis?: KpiUncheckedUpdateManyWithoutDepartmentNestedInput
    users?: UserUncheckedUpdateManyWithoutDepartmentNestedInput
    kpiResults?: KpiResultUncheckedUpdateManyWithoutDepartmentNestedInput
  }

  export type DepartmentUncheckedUpdateManyWithoutParentInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiUpdateWithoutDepartmentInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    formula?: NullableStringFieldUpdateOperationsInput | string | null
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    dataType?: StringFieldUpdateOperationsInput | string
    frequency?: StringFieldUpdateOperationsInput | string
    targetDirection?: StringFieldUpdateOperationsInput | string
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: KpiCategoryUpdateOneRequiredWithoutKpisNestedInput
    targets?: KpiTargetUpdateManyWithoutKpiNestedInput
    results?: KpiResultUpdateManyWithoutKpiNestedInput
  }

  export type KpiUncheckedUpdateWithoutDepartmentInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    formula?: NullableStringFieldUpdateOperationsInput | string | null
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    dataType?: StringFieldUpdateOperationsInput | string
    frequency?: StringFieldUpdateOperationsInput | string
    targetDirection?: StringFieldUpdateOperationsInput | string
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    categoryId?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    targets?: KpiTargetUncheckedUpdateManyWithoutKpiNestedInput
    results?: KpiResultUncheckedUpdateManyWithoutKpiNestedInput
  }

  export type KpiUncheckedUpdateManyWithoutDepartmentInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    formula?: NullableStringFieldUpdateOperationsInput | string | null
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    dataType?: StringFieldUpdateOperationsInput | string
    frequency?: StringFieldUpdateOperationsInput | string
    targetDirection?: StringFieldUpdateOperationsInput | string
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    categoryId?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUpdateWithoutDepartmentInput = {
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hospital?: HospitalUpdateOneWithoutUsersNestedInput
    role?: RoleUpdateOneRequiredWithoutUsersNestedInput
    submittedResults?: KpiResultUpdateManyWithoutSubmittedByNestedInput
    approvedResults?: KpiResultUpdateManyWithoutApprovedByNestedInput
  }

  export type UserUncheckedUpdateWithoutDepartmentInput = {
    id?: IntFieldUpdateOperationsInput | number
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalId?: NullableIntFieldUpdateOperationsInput | number | null
    roleId?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    submittedResults?: KpiResultUncheckedUpdateManyWithoutSubmittedByNestedInput
    approvedResults?: KpiResultUncheckedUpdateManyWithoutApprovedByNestedInput
  }

  export type UserUncheckedUpdateManyWithoutDepartmentInput = {
    id?: IntFieldUpdateOperationsInput | number
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalId?: NullableIntFieldUpdateOperationsInput | number | null
    roleId?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiResultUpdateWithoutDepartmentInput = {
    fiscalYear?: IntFieldUpdateOperationsInput | number
    month?: NullableIntFieldUpdateOperationsInput | number | null
    quarter?: NullableIntFieldUpdateOperationsInput | number | null
    numerator?: NullableFloatFieldUpdateOperationsInput | number | null
    denominator?: NullableFloatFieldUpdateOperationsInput | number | null
    actualValue?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    kpi?: KpiUpdateOneRequiredWithoutResultsNestedInput
    submittedBy?: UserUpdateOneWithoutSubmittedResultsNestedInput
    approvedBy?: UserUpdateOneWithoutApprovedResultsNestedInput
  }

  export type KpiResultUncheckedUpdateWithoutDepartmentInput = {
    id?: IntFieldUpdateOperationsInput | number
    kpiId?: IntFieldUpdateOperationsInput | number
    fiscalYear?: IntFieldUpdateOperationsInput | number
    month?: NullableIntFieldUpdateOperationsInput | number | null
    quarter?: NullableIntFieldUpdateOperationsInput | number | null
    numerator?: NullableFloatFieldUpdateOperationsInput | number | null
    denominator?: NullableFloatFieldUpdateOperationsInput | number | null
    actualValue?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    submittedById?: NullableIntFieldUpdateOperationsInput | number | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedById?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiResultUncheckedUpdateManyWithoutDepartmentInput = {
    id?: IntFieldUpdateOperationsInput | number
    kpiId?: IntFieldUpdateOperationsInput | number
    fiscalYear?: IntFieldUpdateOperationsInput | number
    month?: NullableIntFieldUpdateOperationsInput | number | null
    quarter?: NullableIntFieldUpdateOperationsInput | number | null
    numerator?: NullableFloatFieldUpdateOperationsInput | number | null
    denominator?: NullableFloatFieldUpdateOperationsInput | number | null
    actualValue?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    submittedById?: NullableIntFieldUpdateOperationsInput | number | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedById?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiCreateManyCategoryInput = {
    id?: number
    code: string
    name: string
    nameEn?: string | null
    description?: string | null
    formula?: string | null
    unit?: string | null
    dataType?: string
    frequency?: string
    targetDirection?: string
    minValue?: number | null
    maxValue?: number | null
    departmentId?: number | null
    isActive?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiUpdateWithoutCategoryInput = {
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    formula?: NullableStringFieldUpdateOperationsInput | string | null
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    dataType?: StringFieldUpdateOperationsInput | string
    frequency?: StringFieldUpdateOperationsInput | string
    targetDirection?: StringFieldUpdateOperationsInput | string
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    department?: DepartmentUpdateOneWithoutKpisNestedInput
    targets?: KpiTargetUpdateManyWithoutKpiNestedInput
    results?: KpiResultUpdateManyWithoutKpiNestedInput
  }

  export type KpiUncheckedUpdateWithoutCategoryInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    formula?: NullableStringFieldUpdateOperationsInput | string | null
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    dataType?: StringFieldUpdateOperationsInput | string
    frequency?: StringFieldUpdateOperationsInput | string
    targetDirection?: StringFieldUpdateOperationsInput | string
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    departmentId?: NullableIntFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    targets?: KpiTargetUncheckedUpdateManyWithoutKpiNestedInput
    results?: KpiResultUncheckedUpdateManyWithoutKpiNestedInput
  }

  export type KpiUncheckedUpdateManyWithoutCategoryInput = {
    id?: IntFieldUpdateOperationsInput | number
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    nameEn?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    formula?: NullableStringFieldUpdateOperationsInput | string | null
    unit?: NullableStringFieldUpdateOperationsInput | string | null
    dataType?: StringFieldUpdateOperationsInput | string
    frequency?: StringFieldUpdateOperationsInput | string
    targetDirection?: StringFieldUpdateOperationsInput | string
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    departmentId?: NullableIntFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiTargetCreateManyKpiInput = {
    id?: number
    fiscalYear: number
    targetValue: number
    minValue?: number | null
    maxValue?: number | null
    greenValue?: number | null
    yellowValue?: number | null
    redValue?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiResultCreateManyKpiInput = {
    id?: number
    departmentId: number
    fiscalYear: number
    month?: number | null
    quarter?: number | null
    numerator?: number | null
    denominator?: number | null
    actualValue: number
    status?: string
    remarks?: string | null
    submittedAt?: Date | string | null
    submittedById?: number | null
    approvedAt?: Date | string | null
    approvedById?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiTargetUpdateWithoutKpiInput = {
    fiscalYear?: IntFieldUpdateOperationsInput | number
    targetValue?: FloatFieldUpdateOperationsInput | number
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    greenValue?: NullableFloatFieldUpdateOperationsInput | number | null
    yellowValue?: NullableFloatFieldUpdateOperationsInput | number | null
    redValue?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiTargetUncheckedUpdateWithoutKpiInput = {
    id?: IntFieldUpdateOperationsInput | number
    fiscalYear?: IntFieldUpdateOperationsInput | number
    targetValue?: FloatFieldUpdateOperationsInput | number
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    greenValue?: NullableFloatFieldUpdateOperationsInput | number | null
    yellowValue?: NullableFloatFieldUpdateOperationsInput | number | null
    redValue?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiTargetUncheckedUpdateManyWithoutKpiInput = {
    id?: IntFieldUpdateOperationsInput | number
    fiscalYear?: IntFieldUpdateOperationsInput | number
    targetValue?: FloatFieldUpdateOperationsInput | number
    minValue?: NullableFloatFieldUpdateOperationsInput | number | null
    maxValue?: NullableFloatFieldUpdateOperationsInput | number | null
    greenValue?: NullableFloatFieldUpdateOperationsInput | number | null
    yellowValue?: NullableFloatFieldUpdateOperationsInput | number | null
    redValue?: NullableFloatFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiResultUpdateWithoutKpiInput = {
    fiscalYear?: IntFieldUpdateOperationsInput | number
    month?: NullableIntFieldUpdateOperationsInput | number | null
    quarter?: NullableIntFieldUpdateOperationsInput | number | null
    numerator?: NullableFloatFieldUpdateOperationsInput | number | null
    denominator?: NullableFloatFieldUpdateOperationsInput | number | null
    actualValue?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    department?: DepartmentUpdateOneRequiredWithoutKpiResultsNestedInput
    submittedBy?: UserUpdateOneWithoutSubmittedResultsNestedInput
    approvedBy?: UserUpdateOneWithoutApprovedResultsNestedInput
  }

  export type KpiResultUncheckedUpdateWithoutKpiInput = {
    id?: IntFieldUpdateOperationsInput | number
    departmentId?: IntFieldUpdateOperationsInput | number
    fiscalYear?: IntFieldUpdateOperationsInput | number
    month?: NullableIntFieldUpdateOperationsInput | number | null
    quarter?: NullableIntFieldUpdateOperationsInput | number | null
    numerator?: NullableFloatFieldUpdateOperationsInput | number | null
    denominator?: NullableFloatFieldUpdateOperationsInput | number | null
    actualValue?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    submittedById?: NullableIntFieldUpdateOperationsInput | number | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedById?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiResultUncheckedUpdateManyWithoutKpiInput = {
    id?: IntFieldUpdateOperationsInput | number
    departmentId?: IntFieldUpdateOperationsInput | number
    fiscalYear?: IntFieldUpdateOperationsInput | number
    month?: NullableIntFieldUpdateOperationsInput | number | null
    quarter?: NullableIntFieldUpdateOperationsInput | number | null
    numerator?: NullableFloatFieldUpdateOperationsInput | number | null
    denominator?: NullableFloatFieldUpdateOperationsInput | number | null
    actualValue?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    submittedById?: NullableIntFieldUpdateOperationsInput | number | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedById?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateManyRoleInput = {
    id?: number
    employeeId: string
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string | null
    position?: string | null
    hospitalId?: number | null
    departmentId?: number | null
    isActive?: boolean
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateWithoutRoleInput = {
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hospital?: HospitalUpdateOneWithoutUsersNestedInput
    department?: DepartmentUpdateOneWithoutUsersNestedInput
    submittedResults?: KpiResultUpdateManyWithoutSubmittedByNestedInput
    approvedResults?: KpiResultUpdateManyWithoutApprovedByNestedInput
  }

  export type UserUncheckedUpdateWithoutRoleInput = {
    id?: IntFieldUpdateOperationsInput | number
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalId?: NullableIntFieldUpdateOperationsInput | number | null
    departmentId?: NullableIntFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    submittedResults?: KpiResultUncheckedUpdateManyWithoutSubmittedByNestedInput
    approvedResults?: KpiResultUncheckedUpdateManyWithoutApprovedByNestedInput
  }

  export type UserUncheckedUpdateManyWithoutRoleInput = {
    id?: IntFieldUpdateOperationsInput | number
    employeeId?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    position?: NullableStringFieldUpdateOperationsInput | string | null
    hospitalId?: NullableIntFieldUpdateOperationsInput | number | null
    departmentId?: NullableIntFieldUpdateOperationsInput | number | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiResultCreateManySubmittedByInput = {
    id?: number
    kpiId: number
    departmentId: number
    fiscalYear: number
    month?: number | null
    quarter?: number | null
    numerator?: number | null
    denominator?: number | null
    actualValue: number
    status?: string
    remarks?: string | null
    submittedAt?: Date | string | null
    approvedAt?: Date | string | null
    approvedById?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiResultCreateManyApprovedByInput = {
    id?: number
    kpiId: number
    departmentId: number
    fiscalYear: number
    month?: number | null
    quarter?: number | null
    numerator?: number | null
    denominator?: number | null
    actualValue: number
    status?: string
    remarks?: string | null
    submittedAt?: Date | string | null
    submittedById?: number | null
    approvedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type KpiResultUpdateWithoutSubmittedByInput = {
    fiscalYear?: IntFieldUpdateOperationsInput | number
    month?: NullableIntFieldUpdateOperationsInput | number | null
    quarter?: NullableIntFieldUpdateOperationsInput | number | null
    numerator?: NullableFloatFieldUpdateOperationsInput | number | null
    denominator?: NullableFloatFieldUpdateOperationsInput | number | null
    actualValue?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    kpi?: KpiUpdateOneRequiredWithoutResultsNestedInput
    department?: DepartmentUpdateOneRequiredWithoutKpiResultsNestedInput
    approvedBy?: UserUpdateOneWithoutApprovedResultsNestedInput
  }

  export type KpiResultUncheckedUpdateWithoutSubmittedByInput = {
    id?: IntFieldUpdateOperationsInput | number
    kpiId?: IntFieldUpdateOperationsInput | number
    departmentId?: IntFieldUpdateOperationsInput | number
    fiscalYear?: IntFieldUpdateOperationsInput | number
    month?: NullableIntFieldUpdateOperationsInput | number | null
    quarter?: NullableIntFieldUpdateOperationsInput | number | null
    numerator?: NullableFloatFieldUpdateOperationsInput | number | null
    denominator?: NullableFloatFieldUpdateOperationsInput | number | null
    actualValue?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedById?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiResultUncheckedUpdateManyWithoutSubmittedByInput = {
    id?: IntFieldUpdateOperationsInput | number
    kpiId?: IntFieldUpdateOperationsInput | number
    departmentId?: IntFieldUpdateOperationsInput | number
    fiscalYear?: IntFieldUpdateOperationsInput | number
    month?: NullableIntFieldUpdateOperationsInput | number | null
    quarter?: NullableIntFieldUpdateOperationsInput | number | null
    numerator?: NullableFloatFieldUpdateOperationsInput | number | null
    denominator?: NullableFloatFieldUpdateOperationsInput | number | null
    actualValue?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedById?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiResultUpdateWithoutApprovedByInput = {
    fiscalYear?: IntFieldUpdateOperationsInput | number
    month?: NullableIntFieldUpdateOperationsInput | number | null
    quarter?: NullableIntFieldUpdateOperationsInput | number | null
    numerator?: NullableFloatFieldUpdateOperationsInput | number | null
    denominator?: NullableFloatFieldUpdateOperationsInput | number | null
    actualValue?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    kpi?: KpiUpdateOneRequiredWithoutResultsNestedInput
    department?: DepartmentUpdateOneRequiredWithoutKpiResultsNestedInput
    submittedBy?: UserUpdateOneWithoutSubmittedResultsNestedInput
  }

  export type KpiResultUncheckedUpdateWithoutApprovedByInput = {
    id?: IntFieldUpdateOperationsInput | number
    kpiId?: IntFieldUpdateOperationsInput | number
    departmentId?: IntFieldUpdateOperationsInput | number
    fiscalYear?: IntFieldUpdateOperationsInput | number
    month?: NullableIntFieldUpdateOperationsInput | number | null
    quarter?: NullableIntFieldUpdateOperationsInput | number | null
    numerator?: NullableFloatFieldUpdateOperationsInput | number | null
    denominator?: NullableFloatFieldUpdateOperationsInput | number | null
    actualValue?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    submittedById?: NullableIntFieldUpdateOperationsInput | number | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type KpiResultUncheckedUpdateManyWithoutApprovedByInput = {
    id?: IntFieldUpdateOperationsInput | number
    kpiId?: IntFieldUpdateOperationsInput | number
    departmentId?: IntFieldUpdateOperationsInput | number
    fiscalYear?: IntFieldUpdateOperationsInput | number
    month?: NullableIntFieldUpdateOperationsInput | number | null
    quarter?: NullableIntFieldUpdateOperationsInput | number | null
    numerator?: NullableFloatFieldUpdateOperationsInput | number | null
    denominator?: NullableFloatFieldUpdateOperationsInput | number | null
    actualValue?: FloatFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    submittedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    submittedById?: NullableIntFieldUpdateOperationsInput | number | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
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