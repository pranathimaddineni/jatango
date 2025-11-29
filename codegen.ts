import { CodegenConfig } from '@graphql-codegen/cli';
import dotenv from 'dotenv';

// Configure .env
dotenv.config();

const scalars = {
  Amount: 'string',
  Upload: 'File',
  Short: 'number',
  Long: 'number',
  Decimal: 'number',
  URL: 'string',
  DateTime: 'string',
  Date: 'string',
  UUID: 'string',
  Any: 'any',
  EmailAddress: 'string',
  HexColor: 'string',
  Hsl: 'string',
  Hsla: 'string',
  IPv4: 'string',
  IPv6: 'string',
  MacAddress: 'string',
  NegativeFloat: 'number',
  NegativeInt: 'number',
  NonEmptyString: 'string',
  NonNegativeFloat: 'number',
  NonNegativeInt: 'number',
  NonPositiveFloat: 'number',
  NonPositiveInt: 'number',
  PhoneNumber: 'string',
  PositiveInt: 'number',
  PostalCode: 'string',
  Port: 'number',
  Rgb: 'string',
  UnsignedInt: 'number',
  Barcode: 'string',
  Sku: 'string'
};

const namingConvention = {
  enumValues: 'keep'
};

const typescriptConfig = {
  scalars
};

const config: CodegenConfig = {
  overwrite: true,
  schema: `${process.env.API_URL}/graphql/schema.graphql`,
  documents: 'graphql/**/*.graphql',
  generates: {
    './schema.graphql': {
      plugins: ['schema-ast']
    },
    './src/api/__generated__/types.ts': {
      plugins: ['typescript'],
      config: {
        ...typescriptConfig,
        namingConvention
      }
    },
    'src/api/__generated__/operations.ts': {
      preset: 'import-types',
      plugins: ['typescript-operations'],
      config: {
        ...typescriptConfig,
        arrayInputCoercion: false
      },
      presetConfig: {
        typesPath: './types'
      }
    },
    './src/api/__generated__/possible-types.ts': {
      plugins: ['fragment-matcher']
    },
    './src/api/__generated__/type-policies.ts': {
      plugins: ['typescript-apollo-client-helpers']
    },
    'src/api/__generated__/hooks.ts': {
      preset: 'import-types',
      plugins: ['typescript-react-apollo'],
      presetConfig: {
        typesPath: './operations',
        importTypesNamespace: 'Operations'
      }
    }
  },
  hooks: {
    afterAllFileWrite: 'prettier --write'
  }
};

export default config;
