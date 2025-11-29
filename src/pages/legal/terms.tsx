import React from 'react';
import { Page } from '@/lib';
import { Body1, Center, Heading4, Heading5, Paragraph, VStack, Box } from '@jatango/design';
import LandingNavbar from '@/components/LandingNavbar';
import LandingFooter from '@/components/LandingFooter';

const TermsOfServicePage: Page = () => (
  <>
    <LandingNavbar />
    <Center>
      <VStack maxWidth="62rem" px={{ base: '1.5rem', md: '4rem' }}>
        <Heading4>Terms of Service</Heading4>
        <Body1>
          Welcome to Jatango! Jatango is an e-commerce and live-streaming platform that provides an outlet for sellers
          to have their own live shopping channel and for buyers to purchase directly from sellers.
        </Body1>
        <VStack>
          <Heading5>1. Introduction; Your Agreement to these Terms of Service.</Heading5>
          <Body1>
            IT IS YOUR OBLIGATION TO REVIEW AND READ THESE TERMS OF SERVICE CAREFULLY. THIS IS A BINDING CONTRACT. BY
            ACCESSING, USING, REGISTERING, DOWNLOADING AND/OR SIGNING UP TO OUR WEBSITE LOCATED AT WWW.JATANGO.COM
            SOFTWARE APPLICATIONS OR ANY OTHER PRODUCTS OR SERVICES OFFERED (TOGETHER, THE “JATANGO SERVICE”), YOU ARE
            ENTERING INTO A LEGALLY BINDING AGREEMENT BETWEEN YOU AND JATANGO REGARDING YOUR USE OF THE JATANGO SERVICE,
            YOU AGREE TO BE BOUND BY ALL TERMS DESCRIBED HEREIN AND ALL TERMS INCORPORATED BY REFERENCE, WHICH
            INCORPORATES BY REFERENCE OUR PRIVACY NOTICE, LOCATED AT{' '}
            <a href="/legal/privacy">https://jatango.com/privacy</a> (“TERMS”). IF YOU DO NOT AGREE TO ALL OF THESE
            TERMS, DO NOT ACCESS OR USE THE JATANGO SERVICE.
          </Body1>
          <Body1>
            THE TERMS APPLY WHETHER YOU ARE A USER, BUYER OR SELLER THAT CREATES AN ACCOUNT WITH THE JATANGO SERVICE OR
            AN UNREGISTERED USER.
          </Body1>
          <Body1>
            YOU ACKNOWLEDGE AND AGREE THAT THERE ARE RISKS ASSOCIATED WITH UTILIZING AN INTERNET-BASED MARKETPLACE,
            STREAMING LIVE BROADCASTS AND INTERACTING WITH OTHER USERS IN PERSON AS OUTLINED IN SECTION 18.
          </Body1>
          <Body1>
            YOU ACKNOWLEDGE USING THIS SERVICE DOES NOT CREATE ANY RESPONSIBILITY ON JATANGO LLC FOR THE SUCCESS OR
            FAILURE OF YOUR BUSINESS.
          </Body1>
          <Body1>
            THESE TERMS OF SERVICE INCLUDE A MANDATORY ARBITRATION PROVISION AND CLASS ACTION WAIVER PROVISION, WHICH
            AFFECT YOUR RIGHTS ABOUT HOW TO RESOLVE ANY DISPUTE WITH JATANGO, LLC.
          </Body1>
          <Body1>
            THESE TERMS APPLY TO YOUR ACCESS TO AND USE OF THE JATANGO SERVICE PROVIDED BY JATANGO, LLC. (“JATANGO,”
            “WE” AND “US”) AND DO NOT APPLY TO ANY WEBSITES, THAT ARE LINKED TO THE JATANGO SERVICE. ADDITIONAL TERMS
            (INCLUDING, BUT NOT LIMITED TO, THE TERMS OF STREAMING MEDIA, SOCIAL MEDIA SERVICES, THIRD-PARTY PAYMENT
            PROCESSORS, AND THIRD-PARTY FULFILLMENT PROVIDERS) MAY APPLY TO PARTICULAR FUNCTIONALITIES AND FEATURES
            RELATED TO THE JATANGO SERVICE. FOR ACCESS TO THE TERMS AND CONDITIONS OR PRIVACY POLICIES OF LINKED
            WEBSITES, YOU SHOULD REFER TO THE POLICIES OF THOSE WEBSITES.
          </Body1>
          <Body1>
            JATANGO RESERVES THE RIGHT TO CHANGE THE CONTENTS AND SERVICES OF THE JATANGO SERVICE AT ANY TIME, WITH OR
            WITHOUT NOTICE. FURTHER, FROM TIME TO TIME JATANGO WILL INTRODUCE NEW FEATURES THAT MAY ONLY BE AVAILABLE TO
            CERTAIN USERS. PROVISIONS OF THESE TERMS OF SERVICE RELATING TO SUCH NEW FEATURES, INCLUDING, AT THE
            PRESENT, THE ELECTRONIC PAYMENTS AND FULFILLMENT SOLUTIONS, MAY NOT APPLY TO ALL USERS.
          </Body1>
        </VStack>
        <VStack>
          <Heading5>2. Eligibility</Heading5>
          <VStack>
            <Paragraph bold>A. Age</Paragraph>
            <Body1>
              ONLY USERS WHO ARE THIRTEEN (13) YEARS OF AGE OR OLDER MAY REGISTER FOR OR USE THE JATANGO SERVICE. The
              Jatango Service is not targeted towards, nor intended for use by, anyone under the age of thirteen (13).
              If you are between the ages of thirteen (13) and eighteen (18), you may use the Jatango Service only under
              the supervision of a parent or legal guardian who agrees to be bound by these Terms and any applicable
              additional terms.
            </Body1>
            <Body1>
              You further represent and warrant that you: (a) have not previously been suspended or removed from using
              the Jatango Service; (b) are legally permitted to use the Service, (c) are not barred from using the
              Jatango Service under the laws of the United States (such as its export and re-export restrictions and
              regulations) or any other applicable jurisdiction, and (d) may enter into this agreement without violating
              any other agreement to which you are a party.
            </Body1>
            <Body1>
              If you are registering to use the Jatango Service on behalf of a legal entity, such as company, entity, or
              organization, you further represent and warrant that (i) such legal entity is duly organized and validly
              existing under the applicable laws of the jurisdiction of its organization, and (ii) you are a duly
              authorized representative of that entity with the authority to bind that organization to these Terms and
              grant the licenses set forth.
            </Body1>
            <Body1>
              BY ACCESSING, USING, REGISTERING, DOWNLOADING AND/OR SIGNING UP TO THE JATANGO SERVICE, YOU REPRESENT THAT
              YOU ARE AT LEAST 13 YEARS OF AGE AND HAVE NOT BEEN PREVIOUSLY REMOVED FROM OR PROHIBITED FROM RECEIVING
              THE JATANGO SERVICE.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>B. Disability</Paragraph>
            <Body1>
              Jatango periodically reviews its Website and the Jatango Service for compliance with all state and federal
              disability laws. If you find an accessibility issue with any aspect of Jatango’s’s Website or Jatango
              Services, contact us at 5425 Warner Rd Suite 10, Valley View, OH 44125 or by email at{' '}
              <a href="mailto:accessibility@jatango.com">accessibility@jatango.com</a>. Given the complexity and
              capability of Jatango’s web environment, Jatango has a process of incremental changes to ensure
              compliance.
            </Body1>
          </VStack>
        </VStack>
        <VStack>
          <Heading5>3. Privacy Policy</Heading5>
          <Body1>
            Your privacy is important to us. Please see our Privacy Policy{' '}
            <a href="/legal/privacy">https://jatango.com/legal/privacy</a> for information relating to how we collect,
            use, and disclose your personal information.
          </Body1>
        </VStack>
        <VStack>
          <Heading5>4. Account Registration and Security Responsibilities</Heading5>
          <VStack>
            <Paragraph bold>A. Account and Seller Account</Paragraph>
            <Body1>
              In order to access certain parts of the Jatango Service and/or be a buyer of products, you are required to
              create a user or buyer account (an “Account”) and in order to be a seller of products, you are required to
              create a seller account (“Seller Account”).
            </Body1>
            <Body1>
              In order to open and create an Account or Seller Account, you will be asked to provide us with certain
              information such as an account name and password (“Registration Data”) and answer all questions or fields
              marked “required.” You are fully responsible for all activities that occur under your account, including
              all actions by any other parties, companies, representatives, agents whom you authorize or allow to use
              your account, whether directly, indirectly, implicitly, or otherwise. You agree to: (a) provide true,
              accurate, current and complete Registration Data; (b) maintain and update such Registration Data to keep
              it true, accurate, current and complete; (c) maintain the security of your Account and the Seller Account,
              including by maintaining the security and confidentiality of your login credentials; (d) notify us
              immediately in writing if there is any unauthorized use of your account or breach or attempted breach of
              security of your account; and (e) consent to allow Jatango to contact you for the purpose of confirming
              some or all of your Registration Data, to conduct research and to resolve disputes, as Jatango may elect
              to do from time to time.
            </Body1>
            <Body1>
              Unless expressly permitted in writing by us, you may not sell, rent, lease, share or provide access to
              your Account or Seller Account to anyone else, including without limitation charging anyone for access to
              administrative rights on your account. Notwithstanding the foregoing, a Seller may create sales
              representative and company representative sub-accounts through the Seller Account and also create profile
              pages which contain information on the seller, the products, social media and website links as well as
              previous recorded live streams.
            </Body1>
            <Body1>
              Jatango hereby reserves all available legal rights and remedies to prevent unauthorized use of the Jatango
              Service, including, but not limited to, technological barriers, IP mapping, and, in serious cases,
              directly contacting your Internet Service Provider (ISP) regarding such unauthorized use.
            </Body1>
            <Body1>
              You acknowledge that Jatango can remove your account at any time for any reason. You acknowledge that
              Jatango will not be liable for any loss, damage or other liability to you or others arising from your
              failure to maintain the security of your Account or Seller Account or password or from any unauthorized
              access to or use of your account as a result of your failure to maintain its security. You also
              acknowledge that Jatango is not responsible for loss of business or loss of content, correspondence
              between Buyer and Seller, sales data, or any information whatsoever in any circumstance. You acknowledge
              Jatango is not responsible for your business whatsoever.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>B. Third-Party Accounts</Paragraph>
            <Body1>
              Jatango may permit you to register for and log on to the Jatango Service via certain third-party services.
              If you log on to the Jatango Service via such third-party services (such as a social network), the profile
              information connected to the account you use to log into the Jatango Service, including your name, may be
              used by Jatango to provide and support your Account or Seller Account. You also acknowledge and agree that
              Jatango may publish information regarding your use of the Jatango Service to and in connection with any
              such third-party services with which you use in connection with the Jatango Service. The third-party’s use
              of your information will be subject to that service’s privacy policy. Further information about linking
              your account and use of Third-Party Accounts can be found in our Privacy Policy{' '}
              <a href="/legal/privacy">https://jatango.com/legal/privacy</a>
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>C. Use of Devices and Services</Paragraph>
            <Body1>
              Access to Jatango Service may require the use of your personal computer or mobile device, as well as
              communications with or use of space on such devices. You are responsible for any Internet connection or
              mobile fees and charges that you incur when accessing the Jatango Service.
            </Body1>
          </VStack>
        </VStack>
        <VStack>
          <Heading5>5. Purchases</Heading5>
          <VStack>
            <Paragraph bold>A. Jatango Payment Solution</Paragraph>
            <Body1>
              Jatango has integrated with third-party operated payment processing services from Stripe so buyers and
              sellers may conduct business by credit cards and other electronic payment methods through the Jatango
              Service (“Jatango Payment Solution”).
            </Body1>
            <Body1>
              In order to use the Jatango Service, buyers and sellers must register and enroll with an Electronic
              Payment Company through the Account or Seller Account. Enrollment in the Jatango Payment Solution is
              subject to the Electronic Payment Company’s confirmation that the buyer and seller meet the required
              enrollment criteria. By using the Jatango Payment Solution, you hereby agree that you are entering into an
              agreement with the Electronic Payment Company subject to the terms of its terms of service which is found
              here: <a href="https://stripe.com/privacy">https://stripe.com/privacy</a> (collectively, the “Electronic
              Payment Company Agreement”). Notwithstanding anything to the contrary in the Electronic Payment Company
              Agreement, you will not have the right to have Electronic Payment Company, and will not request that
              Electronic Payment Company, transfer any buyer and seller data Electronic Payment Company collects via the
              Jatango Payment Solution to an alternative payment processor.
            </Body1>
            <Body1>
              Except for the foregoing restriction that supersedes any rights you may have in the Electronic Payment
              Company Agreement; the Electronic Payment Company Agreement is separate from these Terms. Jatango is not a
              party to the Electronic Payment Company Agreement and will not be liable or responsible for the payment
              services provided by Electronic Payment Company. If Electronic Payment Company Agreement discontinues
              providing services in connection with the Jatango Payment Solution, you authorize Electronic Payment
              Company to share your payment method information with an alternative third-party payment processor that is
              or will be integrated into the Jatango Payment Solution.
            </Body1>
            <Body1>
              ELECTRONIC PAYMENT COMPANY MUST ACCEPT BUYER AND SELLER APPLICATIONS TO USE THE JATANGO PAYMENT SOLUTION
              BEFORE BUYER AND SELLER CAN EITHER SEND PAYMENT OR RECEIVE SALES PROCEEDS VIA THE JATANGO PAYMENT
              SOLUTION. IF ELECTRONIC PAYMENT COMPANY REJECTS AN APPLICATION OR BUYER OR SELLER FAILS TO SET UP A SELLER
              ACCOUNT PRIOR TO EITHER SELLING OR BUYING ANY PRODUCTS, THEN ELECTRONIC PAYMENT COMPANY MAY DISABLE OR
              LIMIT THE BUYER’S OR SELLER’S ABILITY TO RECEIVE SALES PROCEEDS VIA THE JATANGO PAYMENT SOLUTION.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>B. Payments Between Buyers and Sellers</Paragraph>
            <Body1>
              All purchases made using the Jatango Payment Solution are made directly between buyer and seller when they
              complete their purchase and sale transaction, pursuant to the terms they determine. ALL PURCHASES ARE
              FINAL, AND THERE ARE NO REFUNDS, UNLESS BUYER AND SELLER OTHERWISE AGREE AND MAKE ARRANGEMENTS FOR A
              REFUND.
            </Body1>
            <Body1>
              Jatango is not responsible to the success or failure of any user of the Jatango Service and is not a party
              to purchase and sale transactions completed using the Jatango Payment Solution and disclaims any and all
              responsibility to facilitate such transactions, except to provide an interface through which the buyer and
              seller can conduct business directly. Jatango further disclaims any and all responsibility to facilitate
              or provide refunds or returns in any manner, other than as expressly provided in the Buyer Protection
              Policy.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>C. Shipping</Paragraph>
            <Body1>
              Jatango is not responsible for shipping your items. Buyers and Sellers are responsible for all terms for
              shipping their own items. Jatango may, in its sole discretion and pursuant to its Shipping Policy,
              recommend a third party to allow sellers to ship purchased items to buyers. Disputes arising from using a
              third party for shipping will be remedied using the third party’s dispute resolution processes. Jatango is
              not a party to transactions conducted between buyers and sellers, or to the shipping of items from sellers
              to buyers, and, other than as expressly provided in the Shipping Policy, Jatango will not be liable for,
              and you release us from any liability to you for, any losses, damages, or delays related to shipping. You
              agree not to use Jatango to mail or cause to be mailed, or ship or cause to be shipped, any item purchased
              and sold through Jatango in a manner that violates the law and/or United States Postal Service or shipping
              regulations, including but not limited to U.S. Postal Service Publication 52. You further warrant that any
              item you mail or ship contains no weapons, ammunition, explosives, living or infectious biological matter,
              human remains, pornography, alcohol, prescription drugs, illegal drugs, currency, dangerous goods,
              hazardous goods, or other goods that may not be shipped or mailed by law. As a seller, you assume full
              responsibility for compliance with all applicable laws and regulations, including those regarding mailing
              and shipping. Anyone who sends, or causes to be sent, a prohibited, illegal, or improperly packaged or
              labeled material can be subject to legal penalties such as civil penalties, fines and/or imprisonment,
              including but not limited to those specified in 18 U.S.C. § 1716 and 39 U.S.C. § 3018. Buyers and Sellers
              are responsible for shipping their own items and must act appropriately, including abiding by best
              business practices and the Terms of Service for using the Jatango Service. Jatango is not liable for lost
              or damaged items, delays in shipping, or Seller refusal to ship items. You acknowledge Jatango does not
              resolve shipping disputes between Buyers and Sellers. If Buyer or Seller is delayed shipping and item or
              refuses to ship an item, Jatango may take actions including but not limited to cancelling accounts, remove
              listings and channels, and take down and remove all information related to use of Jatango Services.
              Jatango is not responsible for any economic loss or loss of business resulting from such removals, nor is
              it under any obligation to provide Buyer or Seller with any sales reports, data, or information related to
              listings or orders of any kind, including orders to be shipped resulting from transactions involving the
              Jatango Service.
            </Body1>
            <VStack>
              <Body1 bold>i. Sellers</Body1>
              <Body1>
                From time to time, Jatango may, in its sole discretion, permit certain sellers to post their items for
                sale in limited regions. Sellers who choose to post nationwide must ship their items in accordance with
                Jatango’s Shipping Policy. When a seller accepts an order shipping estimate provided by Jatango, the
                seller must print a shipping label with the same shipping rate and carrier quoted in the estimate and
                mail the item within 3 business days of accepting the estimate. The seller may cancel an accepted
                shipping estimate until the package is initially scanned for mailing. The buyer’s payment, minus
                Jatango’s service fees, will be released to the seller no later than 3 business days after delivery,
                provided that no Buyer Protection claims are made by the buyer. Buyer Protection claims may result in
                delay and/or cancellation of payment being released to the seller.
              </Body1>
            </VStack>
            <VStack>
              <Body1 bold>ii. Buyers</Body1>
              <Body1>
                From time to time, Buyers will be able to view items posted by sellers who have agreed to use the
                Jatango shipping feature. For these items, the buyer is solely responsible to pay the cost of shipping
                the item from the seller. At checkout, buyers will be presented with a shipping estimate that they can
                choose to either accept or reject before making the purchase. Once the estimate has been accepted,
                buyers can cancel the order up until the seller has printed a shipping label. If there are any problems
                with the delivery or the item, please consult the Jatango Buyer Protection Policy. For any undisclosed
                damage, incorrect or missing items, or items that are not as described, buyers must contact Jatango
                within 3 days of delivery, otherwise Jatango will deem the transaction closed and release the buyer’s
                payment to the seller. Jatango is not responsible for shipping Sellers’ items. Please review the Jatango
                Buyer Protection Policy to learn more.
              </Body1>
            </VStack>
          </VStack>
          <VStack>
            <Paragraph bold>D. Service Fees</Paragraph>
            <Body1>
              The buyer hereby agrees to pay Electronic Payment Company service fees for the sales transactions made
              using the Jatango Payment Solution (“Service Fees”). Jatango reserves the right to change the Service Fees
              at any time.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>E. Seller Use Violations</Paragraph>
            <Body1>
              SELLER’S RIGHT AND/OR ABILITY TO RECEIVE SALES PROCEEDS VIA THE JATANGO PAYMENT SOLUTION MAY BE REVOKED,
              DISABLED OR LIMITED IF THE PURCHASE OR SALE VIOLATES SECTION 8 (ACCEPTABLE USE) OF THESE TERMS, OR ANY
              OTHER TERM OF THIS AGREEMENT, INCLUDING FOR SALES THAT VIOLATE THE PROHIBITED ITEMS LIST.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>F. Taxes</Paragraph>
            <Body1>
              Jatango is not responsible for any of Seller’s tax obligations including without limitation, filing
              information or other returns or documents, or reporting money subject to tax or to pay any tax whatsoever
              on behalf of any party other than Jatango. It is Seller’s responsibility to maintain and file all tax
              information and determine what, if any, taxes apply and are due, with respect to each transaction, sale,
              and order, completed via the Jatango Service, including, for example, sales, use, income, value added, and
              similar taxes. It is also Seller’s responsibility to report the correct taxes to the appropriate tax
              authorities. Jatango is only responsible for withholding, collecting, and remitting sales tax in
              jurisdictions where marketplace facilitators are required to collect and remit sales tax on behalf of
              marketplace sellers. In some jurisdictions, non-collecting sellers must still report sales tax collected
              by the Jatango Service. Seller hereby indemnifies and holds Jatango harmless from any and all liability
              arising out of any obligation to file, pay, remit or otherwise deal in connection with any taxes in any
              jurisdiction, whatsoever.
            </Body1>
          </VStack>
        </VStack>
        <VStack>
          <Heading5>6. Transaction Fees to Jatango</Heading5>
          <VStack>
            <Paragraph bold>A. Fee.</Paragraph>
            <Body1>
              Jatango will collect and retain, as a service fee paid by each seller, 5% from the subtotal amount of each
              sale (“Service Fee”). Such fee is subject to change and the change will be specified via the Jatango
              Service. All Service Fee are denominated in U.S. dollars and are exclusive of any applicable taxes.
              Additionally, a 2.9% fee plus $.30 cents is collected for Stripe Payment Processing.
            </Body1>
            <Paragraph bold>B. Payment Method</Paragraph>
            <Body1>
              Service Fee will be paid through the Jatango Payment Solution. Seller hereby represents and warrants that
              seller is authorized to use Electronic Payment Company seller designates via the Jatango Service and the
              Electronic Payment Company shall automatically pay Jatango Service Fee upon the sale. If the Electronic
              Payment Company does not automatically pay the Service Fee, Seller hereby authorizes Jatango to charge
              seller’s Electronic Payment Company for the total amount of the Service Fee, including any applicable
              taxes and other charges. If the Electronic Payment Company cannot be verified, is invalid or is otherwise
              not acceptable to us, the seller’s order may be suspended or cancelled.
            </Body1>
            <Paragraph bold>C. Errors</Paragraph>
            <Body1>
              Seller’s sole remedy in the event of an error with the Service Fee is to obtain a refund for the excess
              amount charged. To be eligible for such refund, you must provide notice of any such error within 120 days
              of the date of the billing statement in which such error first appeared.
            </Body1>
          </VStack>
        </VStack>
        <VStack>
          <Heading5>7. Discontinuance of the Jatango Service</Heading5>
          <Body1>
            Jatango may, in its sole discretion and without liability to you, modify, discontinue, terminate, suspend or
            shut-down (temporarily or permanently) all or any portion of the Jatango Service at any time, without prior
            notice. Upon any such action by Jatango, you must immediately stop using the Jatango Service. You may also
            cancel your Account or Seller Account at any time, as described in Section 16 below.
          </Body1>
        </VStack>
        <VStack>
          <Heading5>8. Acceptable Use</Heading5>
          <Body1>
            You may use the Website only for lawful purposes and in accordance with these Terms of Service. When
            accessing or using the Jatango Service, you agree that you will not violate any law, contract, intellectual
            property or other third-party right or commit a tort. Without limiting the generality of the foregoing, you
            agree that you will not do, and will not permit any third party to do, any of the following:
          </Body1>
          <Body1>
            <VStack as="ul" spacing="0.5rem">
              <Box as="li">
                Engage in any unauthorized use of the Jatango Service (including, without limitation, political
                campaigning, advertising, or marketing);
              </Box>
              <Box as="li">
                Transmit or otherwise make available any content that: (1) you do not have the right to provide or
                transmit using the Jatango Service, (2) may expose Jatango or its affiliates, licensors, or users to any
                harm or liability, or (3) is harmful, fraudulent, deceptive, threatening, harassing, defamatory,
                obscene, unlawful, untrue, or otherwise objectionable;
              </Box>
              <Box as="li">
                Upload to, transmit, distribute, store, create, or otherwise sell or offer for sale anything that
                violates our Prohibited Items List.
              </Box>
              <Box as="li">
                Transmit or otherwise make available any content that contains software viruses or any other computer
                code, files or programs designed to interrupt, destroy or limit the functionality of any computer
                software or hardware or telecommunications equipment;
              </Box>
              <Box as="li">
                Originate, send, deliver, relay or otherwise transmit unsolicited commercial email or other messages
                through the Jatango Service;
              </Box>
              <Box as="li">Copy any portion of the Jatango Service or any underlying content or source code;</Box>
              <Box as="li">
                Reverse engineer, disassemble or decompile any portion of the Jatango Service or otherwise attempt to
                discover or re-create the source code to any software;
              </Box>
              <Box as="li">Distribute the software or source code behind the Jatango Service to any third party;</Box>
              <Box as="li">
                Make any modification, adaptation, improvement, enhancement, translation or derivative work of or to any
                portion of the Jatango Service;
              </Box>
              <Box as="li">
                Remove, alter, or obscure any copyright or other proprietary notices of Jatango or its affiliates or
                licensors in any portion of the Jatango Service;
              </Box>
              <Box as="li">Obscure or disable any advertisements that appear on or through the Jatango Service;</Box>
              <Box as="li">
                Use any type of automated means, including without limitation any harvesting bot, robot, spider, script,
                crawler, scraper or other automated means or interface not provided by Jatango, to utilize the Jatango
                Service or to collect or extract data;
              </Box>
              <Box as="li">
                Access without authorization any networks, systems, or databases used in providing the Jatango Service
                or any accounts associated with Jatango Service, or to access or use any information therein for any
                purpose;
              </Box>
              <Box as="li">Attempt to probe, test, hack, or otherwise circumvent any security measures;</Box>
              <Box as="li">
                Violate any requirements, policies, procedures or regulations of any network connected to the Jatango
                Service;
              </Box>
              <Box as="li">
                Use the Jatango Service in any manner that could damage, disable, overburden, or otherwise impair the
                Jatango Service (or the networks connected to the Jatango Service);
              </Box>
              <Box as="li">
                Interfere with or disrupt the use and enjoyment by others of the Jatango Service, including without
                limitation attempting, in any manner, to obtain the password, account, or other security information of
                any other user;
              </Box>
              <Box as="li">Falsely state, impersonate, or otherwise misrepresent your identity;</Box>
              <Box as="li">
                Provide false information during Account or Seller Account creation or when using the Jatango Payment
                Solution, or otherwise provide false, inaccurate or misleading information;
              </Box>
              <Box as="li">
                Create more than one Account or Seller Account or create an Account or Seller Account on behalf of
                anyone other than yourself without permission;
              </Box>
              <Box as="li">Use or attempt to use another user’s Account without authorization;</Box>
              <Box as="li">
                Attempt to pay for an item using the Jatango Payment Solution with an electronic payment method that you
                either do not own or are not validly authorized to use;
              </Box>
              <Box as="li">
                Use the Jatango Service in any manner to stalk, harass, invade the privacy of, or otherwise cause harm
                to, any person;
              </Box>
              <Box as="li">
                Use the Jatango Service in any manner that exposes Jatango to any harm or liability of any nature;
              </Box>
              <Box as="li">
                Use the Jatango Service to infringe or violate the intellectual property rights or any other rights of
                anyone else (including Jatango);
              </Box>
              <Box as="li">
                Develop any third-party applications that interact with the Jatango Service without Jatango’s prior
                written consent;
              </Box>
              <Box as="li">
                Use the Jatango Service to engage in any illegal or unauthorized purpose or to engage in, encourage, or
                promote activities that are unlawful, misleading, malicious or discriminatory, including, but not
                limited to violations of these Terms, illegal gambling, fraud, money-laundering, or terrorist
                activities;
              </Box>
              <Box as="li">Transfer any rights granted to you under these Terms; or</Box>
              <Box as="li">
                Encourage or induce any third party to engage in any of the activities prohibited under this section.
              </Box>
            </VStack>
          </Body1>
          <Body1>
            If you violate any of the foregoing, Jatango reserves the right to suspend or terminate your right to access
            and use the Jatango Service immediately without notice, file claims for legal and equitable relief, and you
            will have infringed Jatango’s intellectual property and other rights, which may subject you to prosecution
            and damages. Jatango also reserves the right to take any remedies it deems appropriate under the
            circumstances if you have purchased or sold items that are in violation of these Terms of Service. Jatango
            reserves the right at all times to monitor, review, retain and disclose any information regarding your use
            of the Jatango Service as necessary to satisfy any applicable law, regulation, legal process or governmental
            request. You also acknowledge and agree that Jatango is not responsible or liable for the conduct of, or
            your interactions with, any users of the Jatango Service (whether online or offline). Your interactions with
            other users are solely between you and such users and we are not responsible or liable for any loss, damage,
            injury or harm which results from these interactions. In addition, enforcement of these Terms is solely in
            our discretion, and the absence of enforcement in some instances does not constitute a waiver of our right
            to enforce these Terms in other instances. These Terms do not create any private right of action on the part
            of any third party or any reasonable expectation or promise that the Jatango Service will not contain any
            content that is prohibited by these Terms.
          </Body1>
        </VStack>
        <VStack>
          <Heading5>9. User Content</Heading5>
          <VStack>
            <Paragraph bold>A. Types of User Content</Paragraph>
            <VStack>
              <Body1>Some of the features in the Jatango Service are the following:</Body1>
              <VStack>
                <Paragraph>i. Seller features (collectively, “Seller Content”):</Paragraph>
                <Body1>
                  <VStack as="ul" spacing="0.5rem">
                    <Box as="li">
                      On-Screen Store Display: Allows sellers to list their database of products with pictures along
                      with information on each product.
                    </Box>
                    <Box as="li">
                      On-Screen Product Information: Allows the display of specific information about the product
                      including the price, how many units sold and how many units are still available.
                    </Box>
                    <Box as="li">Logo On-Screen: Allows sellers to upload their logo on the screen.</Box>
                    <Box as="li">
                      On-Screen Phone Number: Allows sellers to add their phone number on the screen for user to call in
                      during a live stream.
                    </Box>
                    <Box as="li">
                      Profile Page: Allows sellers to create their own personal profile page that allows users to see
                      more information about the seller including social media and website links as well as previous
                      recordings of live streams.
                    </Box>
                    <Box as="li">
                      Orders Page: Allows sellers to review, fulfill, cancel, or modify their orders from buyers.
                    </Box>
                    <Box as="li">
                      Analytics: Sellers may have access to their own analytics which track sales, customers, and
                      demographics about their customers.
                    </Box>
                  </VStack>
                </Body1>
                <Paragraph>ii. Buyer features (collectively, “Buyer Content”):</Paragraph>
                <Body1>
                  <VStack as="ul" spacing="0.5rem">
                    <Box as="li">Add To Cart Button: Allows buyers to add products to their cart.</Box>
                    <Box as="li">Cart: Allows buyers to reserve products for purchase at a later time.</Box>
                    <Box as="li">
                      Checkout: Allows buyers to review their cart and shipping/tax estimates before placing an order.
                    </Box>
                  </VStack>
                </Body1>
                <Paragraph>iii. Seller and buyer features (collectively, “Seller and Buyer Content”):</Paragraph>
                <Body1>
                  <VStack as="ul" spacing="0.5rem">
                    <Box as="li">
                      Live Shows: Allow a seller to go live and update the products being shown in real-time. Upon a
                      buyer’s purchase of a product, both the buyer and seller can see a real-time inventory update for
                      the product.
                    </Box>
                  </VStack>
                </Body1>

                <Paragraph>iv. Other (collectively, “Other Content”):</Paragraph>
                <Body1>
                  In the course of using the Jatango Service, you may participate in other activities in which you may
                  create, post, transmit, perform, store content, or otherwise make available certain content,
                  including, but not limited to information about yourself, content, messages, materials, data,
                  information, text, sound, images, photos, graphics, applications, code, data or other items or
                  materials through interactive areas or services, such as posting items for sale, making an offer,
                  private messaging, money earned from each sale, or other areas or services.
                </Body1>
                <Body1>
                  Seller Content, Buyer Content, Seller and Buyer Content and Other Content are collectively, “User
                  Content”.
                </Body1>
              </VStack>
            </VStack>
          </VStack>
          <VStack>
            <Paragraph bold>B. License to Jatango</Paragraph>
            <Body1>
              By submitting, transmitting, displaying, performing, storing or posting User Content, you hereby grant to
              Jatango and its assigns and sublicensees a non-exclusive, unrestricted, transferable, royalty-free,
              perpetual, worldwide, irrevocable, fully sublicensable right to use, reproduce, modify, adapt, publish,
              translate, sell, create derivative works from, distribute, perform, promote, advertise, and display the
              User Content (including without limitation for promoting and redistributing part or all of the Jatango
              Service (and derivative works thereof)) in any current or future form, format, media or media channels now
              known or unknown later developed or discovered in the future, in perpetuity, and your name, identity,
              likeness and voice (or other biographical information), company name, location and any other information
              you submit with the User Content, including money earned by you, in connection with the Jatango Service.
              The use of your or any other User’s name, likeness, or identity in connection with the Jatango Service
              does not imply any endorsement thereof unless explicitly stated otherwise. We also have the right to
              disclose your identity to any third party who is claiming that any content posted by you constitutes a
              violation of their intellectual property rights, or of their right to privacy or any other right.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>C. User Content Representations and Warranties</Paragraph>
            <Body1>
              i. You are solely responsible for your User Content and the consequences of posting or publishing it. By
              uploading and publishing your User Content, you represent, and warrant that: (a) you are the creator and
              owner of the User Content or otherwise have sufficient rights and authority to grant the rights granted
              herein; (b) your User Content does not and will not (1) infringe, violate, or misappropriate any
              third-party right, including any copyright, trademark, patent, trade secret, moral right, privacy right,
              right of publicity, or any other intellectual property or proprietary right or (2) defame any other
              person; and (c) your User Content does not contain any viruses, adware, spyware, worms, or other harmful
              or malicious code.Jatango reserves all rights and remedies against any users who breach these
              representations and warranties.
            </Body1>
            <Body1>
              ii. User Content may be publicly viewable in some instances. Jatango reserves the right, but does not have
              the obligation, to remove, screen or edit any User Content posted, transmitted, or stored on the Jatango
              Service at any time and for any reason without notice. You will not (and will not allow or authorize any
              third party to) post, upload to, transmit, distribute, store, create, solicit, disclose, or otherwise,
              publish through the Jatango Service any of the following:
            </Body1>
            <Body1>
              <VStack as="ul" spacing="0.5rem">
                <Box as="li">
                  User Content that is, in Jatango’s judgment, disrespectful or may expose Jatango, Users or others to
                  harm or liability;
                </Box>
                <Box as="li">
                  User Content that may infringe the patent, trademark, trade secret, copyright, intellectual, privacy
                  or proprietary right of any party;
                </Box>
                <Box as="li">
                  Private information of any third parties, including addresses, phone numbers (except the phone number
                  of sellers to allow buyers to call in and ask questions or comment about the seller’s products) and
                  payment card information;
                </Box>
                <Box as="li">Viruses, corrupted data or other harmful, disruptive, or destructive files; or</Box>
                <Box as="li">
                  User Content that inhibits any other person from using or enjoying the Jatango Service.
                </Box>
              </VStack>
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>D. Content is Uploaded at Your Own Risk</Paragraph>
            <Body1>
              i. Jatango uses reasonable security measures in order to attempt to protect User Content against
              unauthorized copying and distribution. However, Jatango does not guarantee and is not liable for any
              unauthorized copying, use or distribution of User Content. You hereby release and forever waive any claims
              you may have against Jatango for any such unauthorized copying or usage of the User Content, under any
              theory. THE SECURITY MEASURES TO PROTECT USER CONTENT USED BY JATANGO HEREIN ARE PROVIDED AND USED “AS-IS”
              AND WITH NO WARRANTIES OR ASSURANCES THAT SUCH SECURITY MEASURES WILL WITHSTAND ATTEMPTS TO EVADE SECURITY
              MECHANISMS OR THAT THERE WILL BE NO CRACKS, DISABLEMENTS OR OTHER CIRCUMVENTION OF SUCH SECURITY MEASURES.
            </Body1>
            <Body1>
              ii. You are solely responsible for creating backup copies of and replacing your User Content at your sole
              cost and expense. You acknowledge and agree that Jatango is not responsible for any errors or omissions
              that you make in connection with the Jatango Service, nor for loss of content including video, text
              messages, sales data, performance and activity on the Jatango Service including but not limited to
              products and shopping carts, or any information whatsoever in any circumstances, including loss of data,
              data wipe, breach of security, occurrence of technical problems of any kind, coding error, virus, hack, or
              any other cause outlined in the Disclaimer of Warranties in Paragraph 17B, shutdown of any kind of the
              Jatango Service, any ceasing of Jatango business operations, or Force Majeure Event.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>E. Promotions</Paragraph>
            <Body1>
              Users may promote, administer, or conduct a promotion (a contest or sweepstakes) on, through or utilizing
              the Jatango Service (a “Promotion”). If you choose to promote, administer or conduct a Promotion, you must
              adhere to the following rules: (i) You may carry out Promotions to the extent permitted by applicable law
              and you are solely responsible for ensuring that any Promotions comply with any and all applicable laws,
              obligations, and restrictions. (ii) You will be solely responsible for all aspects of and expenses related
              to your Promotion, including, without limitation, the execution, administration, and operation of the
              Promotion; drafting and posting any official rules; selecting winners; issuing prizes; and obtaining all
              necessary third-party permissions and approvals, including, without limitation, filing any and all
              necessary registrations and bonds. Jatango has the right to remove your Promotion from the Jatango Service
              for any reason. (iii) Jatango is not responsible for and does not endorse or support any such Promotions.
              You may not indicate that Jatango is a sponsor or co-sponsor of the Promotion. (iv) All user s should
              display or read out the following when a Promotion is on their page: “This is a promotion by [Your Name].
              Jatango does not sponsor or endorse [Your Name]’s promotion and is not responsible for this promotion”.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>F. Endorsements/Testimonials</Paragraph>
            <Body1>
              You agree that your User Content will comply with the FTC’s Guidelines Concerning the Use of Testimonials
              and Endorsements in Advertising, the FTC’s.com Disclosures Guide, the FTC’s Native Advertising Guidelines,
              and any other guidelines issued by the FTC from time to time (“FTC Guidelines”). For example, if you have
              been paid or provided with free products in exchange for discussing or promoting a product or service
              through the Jatango Service, or if you are an employee of a company and you decide to discuss or promote
              that company’s products or services through the Jatango Service, you agree to comply with the FTC
              Guidelines’ requirements for disclosing such relationships. You, and not Jatango, are solely responsible
              for any endorsements or testimonials you make regarding any product or service through the Jatango
              Service.
            </Body1>
          </VStack>
        </VStack>
        <VStack>
          <Heading5>10. Moderation</Heading5>
          <Body1>
            You agree that Jatango may moderate access to and use of the Jatango Service in our sole discretion through
            any means (including, for example, blocking, filtering, deletion, delay, omission, verification, and/or
            termination of your access. Furthermore, we have the right to remove any posting you make on the Jatango
            Service if, in our opinion, your post does not comply with the content standards set out in Sections 8 and 9
            above, and any other Jatango Service rules, including without limitation the Prohibited Items List. You
            agree not to bypass or attempt to bypass such moderation. You further agree that Jatango is not liable for
            moderating, not moderating or making any representations regarding moderating.
          </Body1>
        </VStack>
        <VStack>
          <Heading5>11. Third-Party Services and Content</Heading5>
          <Body1>
            In addition to the User Content, in using the Jatango Service, you may view content, utilize services, or
            otherwise interact with content and services provided by third-parties, including, but not limited to, the
            Jatango Payment Solution provided by a third-party payment processor, the Jatango fulfillment solution
            through third-party logistics providers, links and/or connections to websites, applications or services of
            such parties (“Third-Party Content”). You are responsible for deciding if you want to access or use
            Third-Party Content that link from the Jatango Service. Jatango does not control, endorse or adopt any
            Third-Party Content and you acknowledge and agree that Jatango will have no responsibility for any
            Third-Party Content or makes no representations or warranties of any kind regarding the Third-Party Content,
            including without limitation, material that may be misleading, incomplete, erroneous, offensive, indecent or
            otherwise objectionable. In addition, your business or other dealings or correspondence with such
            third-parties are solely between you and the third-parties. Jatango is not responsible or liable for any
            damage or loss of any sort caused, or alleged to be caused, by or in connection with any such dealings,
            including the delivery, quality, safety, legality or any other aspect of any good or services that you may
            purchase or sell to or from a third party. In addition, your correspondence or business dealings with, or
            participation in promotions of, advertisers found on or through the Jatango Service are solely between you
            and such advertiser. Access and use of the Third-Party Content, including the information, materials,
            products, and services on or available through Third-Party Content is solely at your own risk.
          </Body1>
        </VStack>
        <VStack>
          <Heading5>12. Feedback</Heading5>
          <Body1>
            Any comments, materials or submissions sent to us, including, but not limited to, ideas, questions,
            comments, suggestions, feedback or the like regarding the Jatango Service or any other products or services
            of Jatango (collectively, &quot;Feedback&quot;), is non-confidential and will become our sole property. We
            will have no obligation to you of any kind, monetary or non-monetary, with respect to such Feedback and will
            be free to reproduce, use, disclose, exhibit, display, transform, create derivative works from and
            distribute the Feedback to others without limitation or obligation. You waive any rights you may have to the
            Feedback (including any copyrights or moral rights). Further, you agree not to submit any feedback that is
            defamatory, illegal, offensive or otherwise violates any right of any third party, or breaches any agreement
            between you and any third party.
          </Body1>
        </VStack>
        <VStack>
          <Heading5>13. Copyright Policy</Heading5>
          <VStack>
            <Paragraph bold>A. Repeat Infringer Policy</Paragraph>
            <Body1>
              In accordance with the Digital Millennium Copyright Act, Title 17, United States Code, Section 512(c),
              (“DMCA”) and other applicable law, Jatango has adopted a policy of terminating, in appropriate
              circumstances and at Jatango’s discretion, users who are deemed to be repeat infringers. We also may, at
              Jatango’s discretion, limit access to the Jatango Service and terminate access of any users who infringe
              any intellectual property rights of others, whether or not there is any repeat infringement.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>B. Copyright Complaints</Paragraph>
            <Body1>
              We will respond to claims of copyright infringement, and will promptly process and investigate notices of
              alleged infringement by third parties and will take appropriate actions under the DMCA where applicable.
              In keeping with the DMCA, notifications of claimed copyright infringement by third parties should be sent
              to Jatango’s designated agent (the “Designated Agent”). If you believe that anything on the Jatango
              Service infringes upon any copyright that you own or control, you may file a notification with Jatango’s
              Designated Agent as set forth below:
            </Body1>
            <Body1>
              To give effective notification of a claim of copyright infringement by a third-party under the DMCA, you
              must send a written communication to the Designated Agent that includes substantially the following: (1) a
              physical or electronic signature of a person authorized to act on behalf of the owner of the exclusive
              right that is allegedly infringed; (2) identification of the copyrighted work, or, if multiple copyrighted
              works are covered by a single notification, a representative list of such works that are claimed to have
              been infringed; (3) identification of the material that is claimed to be infringing or to be the subject
              of infringing activity and that is to be removed or access to which is to be disabled, and information
              reasonably sufficient to permit us to locate the material on Jatango’s website; (4) information reasonably
              sufficient to permit Jatango to contact the complaining party, such as an address or telephone number,
              and, if available, an e-mail address at which the complaining party may be contacted; (5) a statement that
              the complaining party has a good-faith belief that neither the copyright owner, nor its agent nor the law
              has authorized the use of the material in the manner complained of; and (6) a statement that the
              information in the notification is accurate, and under penalty of perjury, that the complaining party is
              authorized to act on behalf of the owner of the exclusive right that is allegedly infringed.
            </Body1>
            <Body1>The Designated Agent for notice of claims of copyright infringement can be reached at:</Body1>
            <Body1>Designated Agent: Jatango Copyright Agent</Body1>
            <Body1>Address of Designated Agent: 8507 North Akins Road, #203, North Royalton, Ohio 44133</Body1>
            <Body1>
              Email Address of Designated Agent: <a href="mailto:copyright@jatango.com">copyright@jatango.com</a>
            </Body1>
            <Body1>
              If a valid notification of alleged copyright infringement is received, we will remove or disable access to
              the material identified in the notice as being infringing or as being the subject of infringing activity,
              and take reasonable steps to notify the alleged infringer that this material has removed or had access
              disabled. Please note that under the DMCA, an alleged infringer has the right to submit a counter-notice
              to have the allegedly infringing material re-published on Jatango’s website. Should that occur, you will
              receive notification from us and, should you wish to have the material subsequently removed, you will be
              required to file a copyright infringement claim in a US federal court.
            </Body1>
            <Body1>
              Additionally, a claimant who makes a misrepresentation concerning copyright infringement may be liable for
              any damages, including costs and attorneys&apos; fees, incurred by the alleged infringer who is injured by
              the misrepresentation as a result of reliance upon the misrepresentation by us in removing or disabling
              access to the material or activity claimed to be infringing or in replacing the removed material or
              ceasing to disable access to it.
            </Body1>
            <Body1>
              If you fail to comply with all of the requirements of the DMCA, your DMCA Notice may not be effective.
            </Body1>
          </VStack>
        </VStack>
        <VStack>
          <Heading5>14. Intellectual Property Rights</Heading5>
          <Body1>
            The Jatango Service is owned and operated by Jatango, LLC. Unless otherwise indicated, the Jatango Service
            and all content, materials, information, functionality and other materials displayed, performed, contained
            or available on or through the Jatango Service, including, without limitation, the Jatango logo, trademarks,
            and all designs, the visual interfaces, text, graphics, pictures, compilation, information, data, sound
            files, images, illustrations, software, computer code (including source code or object code), other files,
            and the selection and arrangement thereof (collectively, the “Materials”) are the proprietary property of
            Jatango or its affiliates or licensors, and are protected by U.S. and international copyright laws and other
            intellectual property rights laws.
          </Body1>
          <Body1>
            Except as otherwise provided, subject to your compliance with all of the terms and conditions of these
            Terms, and in consideration of your promises reflected herein (and with respect to any services requiring
            payment of fees, your payment of such fees), we grant to you a revocable, personal, non-exclusive,
            non-assignable, non-sublicensable and non-transferable license for personal, non-commercial purposes, except
            where explicitly provided otherwise, to (i) access and use the Jatango Service, (ii) cause the Materials to
            be displayed from a computer and/or mobile device and (iii) use the Materials, solely as permitted under
            these Terms (the “License”). Jatango and its affiliates and licensors reserve all rights not expressly
            granted to you in these Terms. You agree that these Terms do not grant you any rights in or licenses to the
            Jatango Service or the Materials, except for this express, limited License. You will not otherwise copy,
            transmit, distribute, sell, resell, license, de-compile, reverse engineer, disassemble, modify, publish,
            participate in the transfer or sale of, create derivative works from, perform, display, incorporate into
            another website, or in any other way exploit any of the Materials or any other part of the Jatango Service
            or any derivative works thereof, in whole or in part for commercial or non-commercial purposes. Without
            limiting the foregoing, you agree not to frame or display the Jatango Service or Materials (or any portion
            thereof) as part of any other website or any other work of authorship without our prior written permission.
            The License granted under this Section will automatically terminate if we suspend or terminate your access
            to the Jatango Service.
          </Body1>
          <Body1>
            Any use of the Jatango Service or the Materials except as specifically authorized in these Terms, without
            the prior written permission of Jatango, is strictly prohibited and may violate intellectual property rights
            or other laws. Unless explicitly stated in these Terms, nothing in them shall be interpreted as conferring
            any license to intellectual property rights, whether by estoppel, implication or other legal principles.
          </Body1>
        </VStack>
        <VStack>
          <Heading5>15. Trademarks</Heading5>
          <Body1>
            Jatango, Jatango.com and other Jatango graphics, logos, slogans used by Jatango, the look and feel of the
            Jatango Service including all page headers, custom graphics, buttons, icons, scripts, and service names are
            trademarks, registered trademarks, or trade dress of Jatango or its affiliates in the U.S. and/or other
            countries, and may not be copied, imitated, or used, in whole or in part, in connection with any product or
            service that is not Jatango’s, in any manner that is likely to cause confusion among customers, or in any
            manner that disparages or discredits Jatango, without our prior written consent. You will not use any
            trademark, product or service name of Jatango without our prior written permission, including without
            limitation any metatags or other “hidden text” utilizing any trademark, product of service name of Jatango.
            All other registered trademarks and service marks are used for reference purposes only, and remain the
            property of their respective owners. Reference to any products, services, processes or other information, by
            name, trademark, manufacturer, supplier or otherwise does not constitute or imply an endorsement,
            sponsorship or recommendation by Jatango or any other affiliation.
          </Body1>
        </VStack>
        <VStack>
          <Heading5>16. Suspension; Termination</Heading5>
          <Body1>
            Jatango may revoke or terminate your License to access or use the Jatango Service for any reason without
            notice at Jatango’s sole discretion. Without limiting the generality of the foregoing, we may revoke or
            terminate the License if you: (i) breach any obligation in these Terms or in any other agreement between you
            and us, (ii) violate any policy or guideline applicable to the Jatango Service or Materials, or any other
            Jatango product or service, or (iii) use the Jatango Service or the Materials other than as specifically
            authorized in these Terms, without our prior written permission. You will stop accessing or using the
            Jatango Service immediately if Jatango suspends or terminates your License to access or use the Jatango
            Service. Jatango reserves the right, but does not undertake any duty, to take appropriate legal action
            including the pursuit of civil, criminal, or injunctive redress against you for continuing to use the
            Jatango Service during suspension or after termination. Jatango may recover its reasonable attorneys’ fees
            and court costs from you for such action. These Terms will remain enforceable against you while your License
            to access or use the Jatango Service is suspended and after it is terminated.
          </Body1>
          <Body1>
            You may also terminate your License to access or use the Jatango Service by closing your Account at any
            time.
          </Body1>
        </VStack>
        <VStack>
          <Heading5>17. Disclaimer of Warranties</Heading5>
          <Body1>
            A. TO THE FULLEST EXTENT PERMITTED UNDER APPLICABLE LAW, AND EXCEPT AS EXPRESSLY PROVIDED TO THE CONTRARY IN
            A WRITING BY US, THE JATANGO SERVICE, THE MATERIALS, THE PAID SERVICES, AND ANY ITEMS SOLD BY USERS THROUGH
            THE JATANGO SERVICE ARE PROVIDED ON AN “AS IS” AND “AS AVAILABLE” BASIS. TO THE MAXIMUM EXTENT PERMITTED
            UNDER APPLICABLE LAW, WE EXPRESSLY DISCLAIM, AND YOU WAIVE, ALL WARRANTIES OF ANY KIND, WHETHER EXPRESS OR
            IMPLIED, INCLUDING, WITHOUT LIMITATION, IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR
            PURPOSE, TITLE AND NON-INFRINGEMENT AS TO THE JATANGO SERVICE, INCLUDING THE INFORMATION, CONTENT AND
            MATERIALS CONTAINED THEREIN, AND ANY ITEMS SOLD THROUGH THE JATANGO SERVICE.
          </Body1>
          <Body1>
            B. WITHOUT LIMITING THE FOREGOING, TO THE FULLEST EXTENT PERMITTED UNDER APPLICABLE LAW, NEITHER JATANGO NOR
            ANY OF ITS AFFILIATES OR LICENSORS, NOR THE RESPECTIVE OFFICERS, DIRECTORS, LICENSORS, EMPLOYEES OR
            REPRESENTATIVES OF SUCH PARTIES (COLLECTIVELY, THE &quot;JATANGO PROVIDERS&quot;) REPRESENT OR WARRANT (I)
            THAT THE JATANGO SERVICE, MATERIALS OR ITEMS SOLD THROUGH THE JATANGO SERVICE WILL MEET YOUR REQUIREMENTS OR
            BE ACCURATE, COMPLETE, APPROPRIATE, RELIABLE OR ERROR FREE; (II) THAT THE JATANGO SERVICE, MATERIALS OR
            ITEMS SOLD THROUGH THE JATANGO SERVICE WILL ALWAYS BE AVAILABLE OR WILL BE UNINTERRUPTED, ACCESSIBLE,
            TIMELY, RESPONSIVE OR SECURE; (III) THAT ANY DEFECTS WILL BE CORRECTED, OR THAT THE JATANGO SERVICE,
            MATERIALS OR ITEMS SOLD THROUGH THE JATANGO SERVICE WILL BE FREE FROM VIRUSES, &quot;WORMS,&quot;
            &quot;TROJAN HORSES&quot; OR OTHER HARMFUL PROPERTIES; (IV) THE ACCURACY, RELIABILITY, TIMELINESS OR
            COMPLETENESS OF ANY MATERIALS AVAILABLE ON OR THROUGH THE JATANGO SERVICE; (V) ANY IMPLIED WARRANTY ARISING
            FROM COURSE OF DEALING OR USAGE OF TRADE; OR (VI) THAT THE JATANGO SERVICE, MATERIALS OR ITEMS SOLD THROUGH
            THE JATANGO SERVICE ARE NON-INFRINGING.
          </Body1>
          <Body1>
            C. YOU ACKNOWLEDGE THAT INFORMATION YOU STORE OR TRANSFER THROUGH THE JATANGO SERVICE MAY BECOME
            IRRETRIEVABLY LOST OR CORRUPTED OR TEMPORARILY UNAVAILABLE DUE TO A VARIETY OF CAUSES, INCLUDING SOFTWARE
            FAILURES, PROTOCOL CHANGES BY THIRD PARTY PROVIDERS, INTERNET OUTAGES, DISASTERS, SCHEDULED OR UNSCHEDULED
            MAINTENANCE, OR OTHER CAUSES OUTSIDE OF OUR REASONABLE CONTROL. YOU ARE SOLELY RESPONSIBLE FOR BACKING UP
            AND MAINTAINING DUPLICATE COPIES OF ANY INFORMATION YOU STORE OR TRANSFER THROUGH THE JATANGO SERVICE.
          </Body1>
          <Body1>
            Some jurisdictions do not allow the disclaimer of implied terms in contracts with consumers, so some or all
            of the disclaimers in this section may not apply to you.
          </Body1>
        </VStack>
        <VStack>
          <Heading5>18. Assumption of Risk</Heading5>
          <Body1>
            YOU ACKNOWLEDGE AND AGREE THAT THERE ARE RISKS ASSOCIATED WITH UTILIZING AN INTERNET-BASED MARKETPLACE,
            STREAMING MEDIA AND INTERACTING WITH OTHER USERS. WE DO NOT INVESTIGATE OR VERIFY ANY USER’S REPUTATION,
            CONDUCT, MORALITY, CRIMINAL BACKGROUND, OR ANY INFORMATION USERS MAY SUBMIT TO THE JATANGO SERVICES. YOU ARE
            SOLELY RESPONSIBLE FOR TAKING ALL NECESSARY PRECAUTIONS WHEN INTERACTING WITH OTHER USERS, PARTICULARLY WHEN
            MEETING A STRANGER IN PERSON FOR THE FIRST TIME]. IT IS POSSIBLE THAT OTHER USERS MAY ATTEMPT TO PHYSICALLY
            HARM OR DEFRAUD YOU OR OBTAIN INFORMATION FROM YOU FOR FRAUDULENT PURPOSES. YOU ARE SOLELY RESPONSIBLE FOR,
            AND ASSUME ALL RISKS RELATED TO, SELLING AND BUYING THROUGH JATANGO’S SERVICES (INCLUDING ALL ONLINE AND
            OFFLINE INTERACTIONS WITH OTHER USERS).
          </Body1>
        </VStack>
        <VStack>
          <Heading5>19. Limitation of Liability</Heading5>
          <Body1>
            A. TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL JATANGO OR THE JATANGO PROVIDERS BE
            LIABLE FOR ANY SPECIAL, INDIRECT, INCIDENTAL OR CONSEQUENTIAL DAMAGES, INCLUDING, BUT NOT LIMITED TO, LOSS
            OF USE, LOSS OF PROFITS OR LOSS OF DATA, WHETHER IN AN ACTION IN CONTRACT, TORT (INCLUDING BUT NOT LIMITED
            TO NEGLIGENCE), OR OTHERWISE, ARISING OUT OF OR IN ANY WAY CONNECTED WITH: (I) USE OF THE JATANGO SERVICE OR
            MATERIALS, INCLUDING, BUT NOT LIMITED TO, ANY DAMAGE CAUSED BY ANY RELIANCE ON, OR ANY DELAYS, INACCURACIES,
            ERRORS OR OMISSIONS IN, ANY OF THE JATANGO SERVICE OR MATERIALS, (II) ANY INABILITY TO USE THE JATANGO
            SERVICE OR MATERIALS FOR WHATEVER REASON, OR (III) ANY GOODS OR SERVICES DISCUSSED, PURCHASED OR OBTAINED,
            DIRECTLY OR INDIRECTLY, THROUGH THE JATANGO SERVICE, EVEN IF JATANGO OR THE JATANGO PROVIDERS ARE ADVISED OF
            THE POSSIBILITY OF SUCH DAMAGES, INCLUDING WITHOUT LIMITATION ANY DAMAGES CAUSED BY OR RESULTING FROM (Y)
            RELIANCE BY ANY USER ON ANY INFORMATION OBTAINED FROM COMPANY, OR (Z) THAT RESULT FROM EVENTS BEYOND
            JATANGO’S OR THE JATANGO PROVIDERS&apos; CONTROL, SUCH AS SITE INTERRUPTIONS, DELETION OF FILES OR EMAIL,
            ERRORS, DEFECTS, VIRUSES, DELAYS IN OPERATION OR TRANSMISSION OR ANY FAILURE OF PERFORMANCE, WHETHER OR NOT
            RESULTING FROM A FORCE MAJEURE EVENT, COMMUNICATIONS FAILURE, THEFT, DESTRUCTION OR UNAUTHORIZED ACCESS TO
            JATANGO’S RECORDS, PROGRAMS OR SERVICES.
          </Body1>
          <Body1>
            B. YOU ACKNOWLEDGE AND AGREE THAT JATANGO HAS OFFERED THE JATANGO SERVICE, USER CONTENT, MATERIALS AND OTHER
            CONTENT AND INFORMATION, SET ITS PRICES, AND ENTERED INTO THESE TERMS OF SERVICE IN RELIANCE UPON THE
            WARRANTY DISCLAIMERS AND THE LIMITATIONS OF LIABILITY SET FORTH HEREIN, THAT THE WARRANTY DISCLAIMERS AND
            THE LIMITATIONS OF LIABILITY SET FORTH HEREIN REFLECT A REASONABLE AND FAIR ALLOCATION OF RISK BETWEEN YOU
            AND JATANGO, AND THAT THE WARRANTY DISCLAIMERS AND THE LIMITATIONS OF LIABILITY SET FORTH HEREIN FORM AN
            ESSENTIAL BASIS OF THE BARGAIN BETWEEN YOU AND JATANGO. JATANGO WOULD NOT BE ABLE TO PROVIDE THE JATANGO
            SERVICE TO YOU ON AN ECONOMICALLY REASONABLE BASIS WITHOUT THESE LIMITATIONS.
          </Body1>
          <Body1>
            C. TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL THE AGGREGATE LIABILITY OF JATANGO
            OR THE JATANGO PROVIDERS (JOINTLY), ARISING OUT OF OR RELATING TO THE USE OF, OR INABILITY TO USE THE OFFER
            UP SERVICE OR OTHERWISE RELATING TO THESE TERMS EXCEED THE GREATER OF (I) ANY COMPENSATION YOU PAY, IF ANY,
            TO JATANGO FOR ACCESS TO OR USE OF THE JATANGO SERVICE OR MATERIALS DURING THE 12 MONTHS PRECEDING THE EVENT
            GIVING RISE TO THE LIABILITY; OR (II) $100 U.S. DOLLARS.
          </Body1>
          <Body1>
            D. THESE LIMITATIONS OF LIABILITY ALSO APPLY WITH RESPECT TO DAMAGES INCURRED BY YOU BY REASON OF ANY
            PRODUCTS OR SERVICES SOLD OR PROVIDED ON ANY REFERENCE SITES OR OTHERWISE BY THIRD PARTIES OTHER THAN
            JATANGO AND RECEIVED THROUGH OR ADVERTISED ON THE JATANGO SERVICE OR RECEIVED THROUGH ANY THIRD-PARTY
            CONTENT.
          </Body1>
          <Body1>
            E. THE LIMITATIONS SET FORTH IN THIS SECTION 19 WILL NOT LIMIT OR EXCLUDE LIABILITY FOR JATANGO OR THE
            JATANGO PROVIDERS&apos; GROSS NEGLIGENCE, INTENTIONAL, WILLFUL, MALICIOUS OR RECKLESS MISCONDUCT OR FRAUD.
          </Body1>
        </VStack>
        <VStack>
          <Heading5>20. Indemnity</Heading5>
          <Body1>
            You agree to hold harmless, defend and indemnify Jatango and the Jatango Providers from all liabilities,
            losses, damages, deficiencies, claims, causes of action, demands and expenses, (including, but not limited
            to, reasonable attorneys&apos; fees), that are due to, arise from or otherwise relate to your conduct or
            your use or misuse of the Jatango Service or Materials, including, without limitation, any actual or
            threatened suit, demand or claim made against Jatango or any Jatango Provider that arises out of or relates
            to: (i) any intellectual property rights or other proprietary rights of any third party, (ii) your breach of
            these Terms including without limitation your breach of any of your representations and warranties; (iii)
            your use of any of the Jatango Service or Materials; (iv) any content that you store on or transmit through
            the Jatango Service; or (v) any items that you mail or ship in connection with the Jatango Service,
            including items sold to other Jatango users. Jatango may assume exclusive control of any defense of any
            matter subject to indemnification by you, and you agree to cooperate with Jatango in such event.
          </Body1>
        </VStack>
        <VStack>
          <Heading5>21. Arbitration</Heading5>
          <Body1>
            PLEASE READ THE FOLLOWING SECTION CAREFULLY BECAUSE IT REQUIRES YOU TO SUBMIT TO BINDING ARBITRATION
            (INCLUDING A JURY TRIAL WAIVER) ANY AND ALL DISPUTES (OTHER THAN SPECIFIED INTELLECTUAL PROPERTY CLAIMS AND
            SMALL CLAIMS) WITH JATANGO AND IT LIMITS THE MANNER IN WHICH YOU CAN SEEK RELIEF FROM JATANGO (NO CLASS
            ARBITRATIONS, CLASS ACTIONS OR REPRESENTATIVE ACTIONS OR ARBITRATIONS).
          </Body1>
          <VStack>
            <Paragraph bold>A. Binding Arbitration</Paragraph>
            <Body1>
              Except for any disputes, claims, suits, actions, causes of action, demands or proceedings (collectively,
              “Disputes”) arising out of or related to a violation of Section 8 or Disputes in which either party seeks
              to bring an individual action in small claims court or seeks injunctive or other equitable relief for the
              alleged unlawful use of intellectual property, including, without limitation, copyrights, trademarks,
              trade names, logos, trade secrets or patents, you and Jatango agree (1) to waive your and Jatango’s
              respective rights to have any and all Disputes arising from or related to these Terms, the Jatango Service
              or the Materials, resolved in a court, and (2) to waive your and Jatango’s respective rights to a jury
              trial. Instead, you and Jatango agree to arbitrate Disputes through binding arbitration (which is the
              referral of a Dispute to one or more persons charged with reviewing the Dispute and making a final and
              binding determination to resolve it instead of having the Dispute decided by a judge or jury in court).
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>B. No Class Arbitrations, Class Actions or Representative Actions</Paragraph>
            <Body1>
              You and Jatango agree that any Dispute arising out of or related to these Terms, the Jatango Service or
              the Materials is personal to you and Jatango and that such Dispute will be resolved solely through
              individual arbitration and will not be brought as a class arbitration, class action or any other type of
              representative proceeding. You and Jatango agree that there will be no class arbitration or arbitration in
              which an individual attempts to resolve a Dispute as a representative of another individual or group of
              individuals. Further, you and Jatango agree that a Dispute cannot be brought as a class or other type of
              representative action, whether within or outside of arbitration, or on behalf of any other individual or
              group of individuals.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>C. Federal Arbitration Act</Paragraph>
            <Body1>
              You and Jatango agree that these Terms affect interstate commerce and that the enforceability of this
              Section 21 shall be both substantively and procedurally governed by and construed and enforced in
              accordance with the Federal Arbitration Act, 9 U.S.C. § 1 et seq. (the “FAA”), to the maximum extent
              permitted by applicable law.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>D. Notice; Informal Dispute Resolution</Paragraph>
            <Body1>
              You and Jatango agree that each party will notify the other party in writing of any arbitrable or small
              claims Dispute within thirty (30) days of the date it arises, so that the parties can attempt in good
              faith to resolve the Dispute informally. Notice to Jatango shall be sent by certified mail or courier to
              Jatango, Inc., Attn: Jatango Designated Agent, 8507 North Akins Road, #203, North Royalton, Ohio 44133.
              Your notice must include (1) your name, postal address, telephone number, the email address you use or
              used for your Account, and, if different, an email address at which you can be contacted, (2) a
              description in reasonable detail of the nature or basis of the Dispute, and (3) the specific relief that
              you are seeking. Our notice to you will be sent to the email address you used to register for your
              Account, and will include (a) our name, postal address, telephone number and an email address at which we
              can be contacted with respect to the Dispute, (b) a description in reasonable detail of the nature or
              basis of the Dispute, and (c) the specific relief that we are seeking. If you and Jatango cannot agree how
              to resolve the Dispute within thirty (30) days after the date notice is received by the applicable party,
              then either you or Jatango may, as appropriate and in accordance with this Section 21, commence an
              arbitration proceeding, or to the extent specifically provided for in section 21(A), file a claim in
              court.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>E. Process</Paragraph>
            <Body1>
              Except for Disputes arising out of or related to a violation of Section 8 or Disputes in which either
              party seeks to bring an individual action in small claims court or seeks injunctive or other equitable
              relief for the alleged unlawful use of intellectual property, including without limitation, copyrights,
              trademarks, trade names, logos, trade secrets or patents, you and Jatango agree that any Dispute must be
              commenced or filed by you or Jatango within one (1) year of the date the Dispute arose, otherwise the
              underlying claim is permanently barred (which means that you and Jatango will no longer have the right to
              assert such claim regarding the Dispute). You and Jatango agree that (1) any arbitration will occur in
              North Royalton, Ohio county of Cuyahoga, (2) arbitration will be conducted confidentially by a single
              arbitrator in accordance with the rules of the Judicial Arbitration and mediation Services (“JAMS”), which
              are hereby incorporated by reference, and (3) that the state or federal courts of the State of Ohio and
              the United States, respectively, sitting in North Royalton and county of Cuyahoga have exclusive
              jurisdiction over any appeals and the enforcement of an arbitration award. You may also litigate a Dispute
              in the small claims court located in the county of your billing address if the Dispute meets the
              requirements to be heard in small claims court.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>F. Authority of the Arbitrator</Paragraph>
            <Body1>
              As limited by the FAA, these Terms and the applicable JAMS rules, the arbitrator will have (1) the
              exclusive authority and jurisdiction to make all procedural and substantive decisions regarding a Dispute,
              including the determination of whether a Dispute is arbitrable, and (2) the authority to grant any remedy
              that would otherwise be available in court; provided, however, that the arbitrator does not have the
              authority to conduct a class arbitration or a representative action, which is prohibited by these Terms.
              The arbitrator may only conduct an individual arbitration and may not consolidate more than one
              individual’s claims, preside over any type of class or representative proceeding or preside over any
              proceeding involving more than one individual.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>G. Rules of JAMS</Paragraph>
            <Body1>
              The rules of JAMS and additional information about JAMS are available on the JAMS website. By agreeing to
              be bound by these Terms, you either (1) acknowledge and agree that you have read and understand the rules
              of JAMS, or (2) waive your opportunity to read the rules of JAMS and any claim that the rules of JAMS are
              unfair or should not apply for any reason.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>H. Severability</Paragraph>
            <Body1>
              If any term, clause or provision of this Section 21 is held invalid or unenforceable, it will be so held
              to the minimum extent required by law, and all other terms, clauses and provisions of this Section 21 will
              remain valid and enforceable. Further, the waivers set forth in Section 20(B) are severable from the other
              provisions of these Terms and will remain valid and enforceable, except as prohibited by applicable law.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>I. Opt-Out Right</Paragraph>
            <Body1>
              You have the right to opt out of binding arbitration within thirty (30) days of the date you first
              accepted the terms of this Section 20 by writing to: Jatango, LLC., Attn: Jatango Designated Agent, 8507
              North Akins Road, #203, North Royalton, Ohio 44133. In order to be effective, the opt-out notice must
              include your full name and clearly indicate your intent to opt-out of binding arbitration. By opting out
              of binding arbitration, you are agreeing to resolve Disputes in accordance with Section 21.
            </Body1>
          </VStack>
        </VStack>
        <VStack>
          <Heading5>22. Governing Law; Venue</Heading5>
          <Body1>
            These Terms, your access to and use of the Jatango Service and Materials shall be governed by and construed
            and enforced in accordance with the laws of the State of Ohio without regard to conflict of law rules or
            principles (whether of the State of Ohio or any other jurisdiction) that would cause the application of the
            laws of any other jurisdiction. Any Dispute between the parties that is not subject to arbitration or cannot
            be heard in small claims court, shall be resolved in the state or federal courts of the State of Ohio and
            the United States, respectively, sitting in North Royalton County, Cuyahoga.
          </Body1>
        </VStack>
        <VStack>
          <Heading5>23. Miscellaneous</Heading5>
          <VStack>
            <Paragraph bold>A. Entire Agreement; Order of Precedence</Paragraph>
            <Body1>
              These Terms and the Privacy Policy <a href="/legal/privacy">https://jatango.com/legal/privacy</a> contain
              the entire agreement and supersede all prior and contemporaneous understandings between the parties
              regarding the Jatango Service. These Terms do not alter the terms or conditions of any other electronic or
              written agreement you may have with Jatango for the Jatango Service or for any other Jatango product,
              feature, service or otherwise. In the event of any conflict between these Terms and any other agreement
              you may have with Jatango, the terms of that other agreement will control only if these Terms are
              specifically identified and declared to be overridden by such other agreement.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>B. Amendments</Paragraph>
            <Body1>
              We reserve the right to make changes or modifications to these Terms from time to time, in our sole
              discretion. If we make changes to these Terms, we will provide you with notice of such changes, such as by
              sending you an email and/or by posting the amended Terms via the Jatango Service and updating the “Last
              Updated” date at the bottom of these Terms. All amended Terms will become effective immediately on the
              date they are posted to the Jatango Service unless we state otherwise via our notice of such amended
              Terms. Any amended Terms will apply prospectively to use of the Jatango Service after such changes become
              effective. Your continued use of the Jatango Service following the effective date of such changes will
              constitute your acceptance of such changes. If you do not agree to any amended Terms, you must discontinue
              using the Jatango Service.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>C. Severability</Paragraph>
            <Body1>
              If any provision of these Terms is held to be unenforceable for any reason, such provision will be
              reformed only to the extent necessary to make it enforceable, and such decision will not affect the
              enforceability of such provision under other circumstances, or of the remaining provisions hereof under
              all circumstances.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>D. Waiver</Paragraph>
            <Body1>
              Our failure or delay in exercising any right, power or privilege under these Terms will not operate as a
              waiver thereof.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>E. Relationship</Paragraph>
            <Body1>
              Jatango is an independent contractor for all purposes, and is not your agent or trustee. You are not an
              agent of Jatango.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>F. Assignment</Paragraph>
            <Body1>
              You may not assign or transfer any of your rights or obligations under these Terms without prior written
              consent from Jatango, including by operation of law or in connection with any change of control. Jatango
              may assign or transfer any or all of its rights under these Terms, in whole or in part, without obtaining
              your consent or approval.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>G. Headings</Paragraph>
            <Body1>
              Headings of sections are for convenience only and will not be used to limit or construe such sections.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>H. Survival</Paragraph>
            <Body1>
              Sections 17 Disclaimer of Warranties), 19 (Limitation of Liability), 20 (Indemnity), 21 (Arbitration), 22
              (Governing Law; Venue), this Section 23 (Miscellaneous), and any other term that, by its nature, should
              survive, will survive any termination or expiration of these Terms.
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>I. Questions</Paragraph>
            <Body1>
              Questions about these Term should be sent to <a href="mailto:terms@jatango.com">terms@jatango.com</a>
            </Body1>
          </VStack>
        </VStack>
        <Paragraph>Updated: Dec 2, 2021</Paragraph>
        <VStack>
          <Heading5>PROHIBITED ITEMS LIST</Heading5>
          <Body1>
            Although most things can be sold through Jatango Service, there are certain items we don’t allow for sale,
            some items due to legal, health and safety risks and concerns or items that may be considered offensive.
          </Body1>
          <Body1>Here are the following items are not allowed for sale:</Body1>
          <VStack>
            <Paragraph bold>Alcohol, Drugs & Tobacco</Paragraph>
            <Body1>
              <VStack as="ul" spacing="0.5rem">
                <Box as="li">Alcohol</Box>
                <Box as="li">Prescription drugs</Box>
                <Box as="li">Drugs, narcotics, or controlled substances (even those that are legal in some states)</Box>
                <Box as="li">Items marketed for the purpose of intoxication</Box>
                <Box as="li">Drug paraphernalia such as bongs, vaporizers, and pipes</Box>
                <Box as="li">
                  Tobacco and related products, including e-cigarettes, e-juice, vaporizers, mods, hookahs, and hookah
                  accessories
                </Box>
              </VStack>
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>Adult & Mature Content</Paragraph>
            <Body1>
              <VStack as="ul" spacing="0.5rem">
                <Box as="li">Explicit sexual content or nudity</Box>
                <Box as="li">Pornography</Box>
                <Box as="li">Adult toys</Box>
              </VStack>
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>Living and Biological Products</Paragraph>
            <Body1>
              <VStack as="ul" spacing="0.5rem">
                <Box as="li">Pets and other live animals</Box>
                <Box as="li">Animal products derived from endangered or threatened species</Box>
                <Box as="li">Living or infectious biological matter</Box>
                <Box as="li">Human remains </Box>
                <Box as="li">Animal remains</Box>
              </VStack>
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>Counterfeit or Replica Items</Paragraph>
            <Body1>
              <VStack as="ul" spacing="0.5rem">
                <Box as="li">
                  Counterfeits, fakes, and replicas of brand-name items, including items “inspired” by a brand without
                  permission of the owner
                </Box>
                <Box as="li">Bootlegged or unauthorized recordings</Box>
                <Box as="li">Pirated copies of any copyrighted materials</Box>
                <Box as="li">
                  Use of a trademark or other implied affiliation with a brand that you do not own or control
                </Box>
              </VStack>
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>Dangerous Items</Paragraph>
            <Body1>
              <VStack as="ul" spacing="0.5rem">
                <Box as="li">Firearms, no exceptions.</Box>
                <Box as="li">
                  Knives primarily used as weapons or for self-defense. Note: Cutlery, kitchen, and utility knives are
                  generally permitted
                </Box>
                <Box as="li">
                  Mace, pepper spray, bear spray, tasers, and other weapons used to subdue humans or animals
                </Box>
                <Box as="li">
                  Paintball guns, BB guns, guns that fire blanks, Airsoft Guns, and all related ammunition and
                  accessories
                </Box>
                <Box as="li">Sporting weapons such as bows and arrows, crossbows, and archery items</Box>
                <Box as="li">
                  Swords, if sharpened or functional. Note: Decorative blunt swords are generally permitted
                </Box>
                <Box as="li">
                  Weapon parts and accessories, including any item that attaches to a firearm, ammunition, bullets,
                  clips, arrows, and bolts
                </Box>
                <Box as="li">
                  Body armor, including Kevlar and other tactical and protective vests, except protective clothing for
                  sporting activities
                </Box>
                <Box as="li">Hazardous Materials such as:</Box>
                <VStack as="ul" spacing="0.5rem">
                  <Box as="li">Fireworks</Box>
                  <Box as="li">Explosives</Box>
                </VStack>
                <Box as="li">Recalled Items</Box>
                <VStack as="ul" spacing="0.5rem">
                  <Box as="li">Items subject to recall</Box>
                  <Box as="li">Items deemed to pose significant health or safety risks to others</Box>
                </VStack>
              </VStack>
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>Food Items</Paragraph>
            <VStack>
              <Body1>
                <VStack as="ul" spacing="0.5rem">
                  <Box as="li">Most perishable goods, including meat, seafood, dairy, and cut fruits or vegetables</Box>
                  <Box as="li">Homemade shelf products, such as jams, jellies, and pickles</Box>
                  <Box as="li">Homemade meals or baked goods</Box>
                  <Box as="li">Eggs sold outside of the seller&apos;s farm</Box>
                </VStack>
              </Body1>
              <Body1>Exceptions to this policy include:</Body1>
              <Body1>
                <VStack as="ul" spacing="0.5rem">
                  <Box as="li">Whole, uncut fruits and vegetables</Box>
                  <Box as="li">Eggs sold directly on the seller&apos;s farm</Box>
                  <Box as="li">
                    Unopened and packaged commercially sold food goods (canned soup, packages of cookies, etc.) as long
                    as the packaging has not been tampered with and the items are sold before their expiration date
                  </Box>
                </VStack>
              </Body1>
            </VStack>
          </VStack>
          <Paragraph bold>Gift Cards</Paragraph>
          <VStack>
            <Paragraph bold>Illegal Items or Encouraging Illegal Activity</Paragraph>
            <Body1>
              <VStack as="ul" spacing="0.5rem">
                <Box as="li">Stolen or found goods</Box>
                <Box as="li">Items received through Government Assistance</Box>
                <Box as="li">
                  Fake or forged documents (such as licenses, IDs, diplomas, and government-issued documents)
                </Box>
                <Box as="li">Offers to trade for illegal goods</Box>
                <Box as="li">
                  Police or Security badges or uniforms. These items can be used to impersonate an officer or gain
                  access to secure areas
                </Box>
              </VStack>
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>Intangible Items</Paragraph>
            <Body1>
              <VStack as="ul" spacing="0.5rem">
                <Box as="li">
                  <Paragraph bold>Services</Paragraph>
                  <VStack as="ul" spacing="0.5rem">
                    <Box as="li">Services for made-to-order items such as custom food items and flowers</Box>
                    <Box as="li">Services for intangible items such as dog walking, babysitting, and IT support</Box>
                  </VStack>
                </Box>
                <Box as="li">
                  <Paragraph bold>Advertisements</Paragraph>
                  <VStack as="ul" spacing="0.5rem">
                    <Box as="li">Links to or information about flea markets, yard sales, and garage sales</Box>
                    <Box as="li">URLs or links to websites</Box>
                    <Box as="li">Rentals and timeshares</Box>
                    <Box as="li">Job postings</Box>
                    <Box as="li">Lost pet ads</Box>
                    <Box as="li">Automotive financing</Box>
                  </VStack>
                </Box>
                <Box as="li">
                  <Paragraph bold>Wanted ads</Paragraph>
                </Box>
                <Box as="li">
                  <Paragraph bold>Solicitations</Paragraph>
                </Box>
              </VStack>
            </Body1>
          </VStack>
          <VStack>
            <Paragraph bold>Medical & Healthcare Items</Paragraph>
            <Body1>
              <VStack as="ul" spacing="0.5rem">
                <Box as="li">
                  Devices, drugs, and medications that require a prescription from a licensed medical practitioner (such
                  as a dentist, doctor, optometrist, or veterinarian)
                </Box>
                <Box as="li">Pills, vitamins, and supplements</Box>
                <Box as="li">Contact lenses</Box>
                <Box as="li">Used cosmetics</Box>
                <Box as="li">Used makeup sponges and applicators</Box>
                <Box as="li">Needles and items containing needles (such as syringes or tattoo equipment)</Box>
              </VStack>
            </Body1>
          </VStack>
          <VStack spacing="0.5rem">
            <Paragraph bold>Offensive Materials</Paragraph>
            <Body1>Examples:</Body1>
            <Body1>
              <VStack as="ul" spacing="0.5rem">
                <Box as="li">Posts containing racial slurs</Box>
                <Box as="li">Posts promoting intolerance or discrimination</Box>
                <Box as="li">
                  Items that promote, support, or commemorate groups with views of hatred or intolerance (for example
                  Nazi, Neo-Nazi, or KKK groups)
                </Box>
                <Box as="li">Items that depict or glorify violence against people or animals</Box>
              </VStack>
            </Body1>
          </VStack>
        </VStack>
      </VStack>
    </Center>
    <LandingFooter />
  </>
);

export default TermsOfServicePage;
