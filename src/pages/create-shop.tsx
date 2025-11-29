import React, { useEffect, useState } from 'react';
import { NextPage } from 'next';
import { withPageAuthRequired } from '@auth0/nextjs-auth0';
import { withTranslations } from '@/ssr';
import { CountryCode, CreateShopError, StateProvinceCode, useCreateShop } from '@/api';
import LandingNavbar from '@/components/LandingNavbar';
import LandingFooter from '@/components/LandingFooter';
import CreateShopDetailsForm, { CreateShopDetailsData } from '@/components/CreateShopDetailsForm';
import CreateShopInitialForm, { CreateShopInitialData } from '@/components/CreateShopInitialForm';
import { useAuth } from '@/lib';

const CreateShopPage: NextPage = () => {
  const { login } = useAuth();
  const [loading, setLoading] = useState<boolean>(false);
  const [step, setStep] = useState<'initial' | 'details'>('initial');
  const [createShop, { errors }] = useCreateShop();
  const [shopInitialData, setShopInitialData] = useState<CreateShopInitialData | null>(null);
  const [shopDetailsData, setShopDetailsData] = useState<CreateShopDetailsData | null>(null);

  return (
    <>
      <LandingNavbar />
      {step === 'initial' ? (
        <CreateShopInitialForm
          data={shopInitialData}
          onSubmit={(data) => {
            setShopInitialData(data);
            setStep('details');
          }}
        />
      ) : (
        <CreateShopDetailsForm
          data={shopDetailsData}
          errors={errors as CreateShopError[]}
          loading={loading}
          onSubmit={async (data) => {
            setLoading(true);
            setShopDetailsData(data);

            try {
              const { shop } = await createShop({
                name: shopInitialData!.name,
                description: '',
                slug: shopInitialData!.slug.trim(),
                contactEmail: data.contactEmail.trim(),
                phone: data.phone,
                country: CountryCode.US,
                legalBusinessName: data.legalBusinessName,
                address: {
                  name: data.legalBusinessName ?? shopInitialData!.name,
                  line1: data.line1.trim(),
                  line2: data.line2?.trim() ?? null,
                  companyName: data.legalBusinessName?.trim() ?? null,
                  phone: data.phone ?? null,
                  cityLocality: data.cityLocality?.trim(),
                  stateProvince: data.stateProvince as StateProvinceCode,
                  postalCode: data.postalCode?.trim(),
                  countryCode: CountryCode.US
                }
              });

              if (shop) {
                login(`/${shop!.slug}`);
              } else {
                setLoading(false);
              }
            } catch (error) {
              console.error('Error creating shop', error);
              setLoading(false);
            }
          }}
        />
      )}
      <LandingFooter />
    </>
  );
};

export default CreateShopPage;

export const getServerSideProps = withTranslations(withPageAuthRequired(), ['create-shop']);
