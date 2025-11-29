import { ServerSideQuery } from '@/lib';
import { ViewerCustomerDocument, ViewerCustomerQuery, ViewerCustomerQueryVariables } from '@/api';

export const viewerCustomer: ServerSideQuery = async (client) =>
  client.query<ViewerCustomerQuery, ViewerCustomerQueryVariables>({
    query: ViewerCustomerDocument
  });
