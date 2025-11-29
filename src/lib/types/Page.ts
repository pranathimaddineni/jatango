import { NextPage } from 'next';
import { FC } from 'react';

export type Page<P = {}, IP = P> = NextPage<P, IP> & {
  layout?: FC;
};
