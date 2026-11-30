import { Link } from '../lib/router';
import { siteConfig } from '../siteConfig';
import { LegalContact, LegalLayout, Term, companyNames } from './Legal';

export default function Terms() {
  return (
    <LegalLayout
      title="Terms and Conditions"
      id="terms-title"
      intro={<p>Please read these terms and conditions carefully before using Our Service.</p>}
    >
      <h2>Interpretation and Definitions</h2>
      <h3>Interpretation</h3>
      <p>
        The words whose initial letters are capitalized have meanings defined under the following conditions. The
        following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
      </p>
      <h3>Definitions</h3>
      <p>For the purposes of these Terms and Conditions:</p>
      <dl className="legal-defs">
        <Term name="Affiliate">
          means an entity that controls, is controlled by, or is under common control with a party, where "control"
          means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for
          election of directors or other managing authority.
        </Term>
        <Term name="Country/State">refers to: New York, United States.</Term>
        <Term name="Company">
          (referred to as either "the Company", "We", "Us" or "Our" in these Terms and Conditions) refers to Tavrions,
          operated by {companyNames}.
        </Term>
        <Term name="Device">means any device that can access the Service such as a computer, a cell phone or a digital tablet.</Term>
        <Term name="Service">
          refers to the Website. The Tavrions application itself, available at {siteConfig.dashboardUrl.replace('https://', '')}, is
          provided under a separate agreement with each customer and is not covered by these Terms.
        </Term>
        <Term name="Terms and Conditions">
          (also referred to as "Terms") means these Terms and Conditions, including any documents expressly incorporated
          by reference, which govern Your access to and use of the Service and form the entire agreement between You and
          the Company regarding the Service.
        </Term>
        <Term name="Third-Party Social Media Service">
          means any services or content (including data, information, products or services) provided by a third party
          that is displayed, included, made available, or linked to through the Service.
        </Term>
        <Term name="Website">
          refers to Tavrions, accessible from <Link to="/">{siteConfig.url}/</Link>
        </Term>
        <Term name="You">
          means the individual accessing or using the Service, or the company, or other legal entity on behalf of which
          such individual is accessing or using the Service, as applicable.
        </Term>
      </dl>

      <h2>Acknowledgment</h2>
      <p>
        These are the Terms and Conditions governing the use of this Service and the agreement between You and the
        Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the
        Service.
      </p>
      <p>
        Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and
        Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.
      </p>
      <p>
        By accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree with any
        part of these Terms and Conditions then You may not access the Service.
      </p>
      <p>You represent that you are over the age of 18. The Company does not permit those under 18 to use the Service.</p>
      <p>
        Your access to and use of the Service is also subject to Our <Link to="/privacy">Privacy Policy</Link>, which
        describes how We collect, use, and disclose personal information. Please read Our Privacy Policy carefully before
        using Our Service.
      </p>

      <h2>Website Content and Illustrative Previews</h2>
      <p>
        The Service describes the Tavrions cloud infrastructure monitoring and optimisation platform. We aim to keep
        this information accurate and up to date, but it is provided for general information only and may change
        without notice.
      </p>
      <p>
        Dashboards, charts, timelines, figures and incident examples marked "Illustrative preview" are invented sample
        data drawn to explain how the application works. They do not show real customer data or real results.
      </p>
      <p>
        Technologies described on the product page as proposed, including NVIDIA technologies, are shown as technology
        positioning only. They are not part of the Tavrions core application and are not integrated or deployed in it.
        NVIDIA and related names are trademarks of NVIDIA Corporation. Tavrions is not affiliated with or endorsed by
        NVIDIA.
      </p>

      <h2>Contact Form and Newsletter</h2>
      <p>
        When You send a message through the contact form or sign up for the newsletter, You agree to provide accurate
        information and not to submit anything unlawful, misleading, abusive or harmful. We may ignore or delete
        submissions that appear to be spam or misuse. You can unsubscribe from the newsletter at any time. How We handle
        the information You submit is explained in Our <Link to="/privacy">Privacy Policy</Link>.
      </p>

      <h2>Intellectual Property</h2>
      <p>
        The Service and its original content, including the Tavrions name, logo, text, illustrations and design, are and
        will remain the property of the Company and its licensors. You may view and print pages for Your own reference.
        You may not copy, modify, distribute or reuse them for any other purpose without Our prior written permission.
        Other trademarks mentioned on the Service belong to their respective owners.
      </p>

      <h2>Acceptable Use</h2>
      <p>
        You agree not to misuse the Service, including by attempting to gain unauthorised access to it or to the systems
        behind it, introducing malicious code, sending automated or bulk submissions through its forms, or interfering
        with its normal operation.
      </p>

      <h2>Links to Other Websites</h2>
      <p>Our Service may contain links to third-party websites or services that are not owned or controlled by the Company.</p>
      <p>
        The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices
        of any third-party websites or services. You further acknowledge and agree that the Company shall not be
        responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in
        connection with the use of or reliance on any such content, goods or services available on or through any such
        websites or services.
      </p>
      <p>
        We strongly advise You to read the terms and conditions and privacy policies of any third-party websites or
        services that You visit.
      </p>

      <h2>Links from a Third-Party Social Media Service</h2>
      <p>
        The Service may display, include, make available, or link to content or services provided by a Third-Party
        Social Media Service. A Third-Party Social Media Service is not owned or controlled by the Company, and the
        Company does not endorse or assume responsibility for any Third-Party Social Media Service.
      </p>
      <p>
        You acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any
        damage or loss caused or alleged to be caused by or in connection with Your access to or use of any Third-Party
        Social Media Service, including any content, goods, or services made available through them. Your use of any
        Third-Party Social Media Service is governed by that Third-Party Social Media Service's terms and privacy
        policies.
      </p>

      <h2>Termination</h2>
      <p>
        We may terminate or suspend Your access immediately, without prior notice or liability, for any reason
        whatsoever, including without limitation if You breach these Terms and Conditions.
      </p>
      <p>Upon termination, Your right to use the Service will cease immediately.</p>

      <h2>Limitation of Liability</h2>
      <p>
        Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers
        under any provision of these Terms and Your exclusive remedy for all of the foregoing shall be limited to 100
        USD. The Service is free to use and nothing is sold through it.
      </p>
      <p>
        To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be liable for
        any special, incidental, indirect, or consequential damages whatsoever (including, but not limited to, damages
        for loss of profits, loss of data or other information, for business interruption, for personal injury, loss of
        privacy arising out of or in any way related to the use of or inability to use the Service, third-party software
        and/or third-party hardware used with the Service, or otherwise in connection with any provision of these
        Terms), even if the Company or any supplier has been advised of the possibility of such damages and even if the
        remedy fails of its essential purpose.
      </p>
      <p>
        Some states do not allow the exclusion of implied warranties or limitation of liability for incidental or
        consequential damages, which means that some of the above limitations may not apply. In these states, each
        party's liability will be limited to the greatest extent permitted by law.
      </p>

      <h2>"AS IS" and "AS AVAILABLE" Disclaimer</h2>
      <p>
        The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of
        any kind. To the maximum extent permitted under applicable law, the Company, on its own behalf and on behalf of
        its Affiliates and its and their respective licensors and service providers, expressly disclaims all warranties,
        whether express, implied, statutory or otherwise, with respect to the Service, including all implied warranties
        of merchantability, fitness for a particular purpose, title and non-infringement, and warranties that may arise
        out of course of dealing, course of performance, usage or trade practice. Without limitation to the foregoing,
        the Company provides no warranty or undertaking, and makes no representation of any kind that the Service will
        meet Your requirements, achieve any intended results, be compatible or work with any other software,
        applications, systems or services, operate without interruption, meet any performance or reliability standards
        or be error free or that any errors or defects can or will be corrected.
      </p>
      <p>
        Without limiting the foregoing, neither the Company nor any of the company's provider makes any representation or
        warranty of any kind, express or implied: (i) as to the operation or availability of the Service, or the
        information, content, and materials or products included thereon; (ii) that the Service will be uninterrupted or
        error-free; (iii) as to the accuracy, reliability, or currency of any information or content provided through
        the Service; or (iv) that the Service, its servers, the content, or e-mails sent from or on behalf of the
        Company are free of viruses, scripts, trojan horses, worms, malware, timebombs or other harmful components.
      </p>
      <p>
        Some jurisdictions do not allow the exclusion of certain types of warranties or limitations on applicable
        statutory rights of a consumer, so some or all of the above exclusions and limitations may not apply to You. But
        in such a case the exclusions and limitations set forth in this section shall be applied to the greatest extent
        enforceable under applicable law.
      </p>

      <h2>Governing Law</h2>
      <p>
        The laws of the Country/State, excluding its conflicts of law rules, shall govern these Terms and Your use of the
        Service. Your use of the Service may also be subject to other local, state, national, or international laws,
        including the laws of Sri Lanka where Tavrions Solutions (Pvt) Ltd is based.
      </p>

      <h2>Disputes Resolution</h2>
      <p>
        If You have any concern or dispute about the Service, You agree to first try to resolve the dispute informally by
        contacting the Company.
      </p>

      <h2>For European Union (EU) Users</h2>
      <p>
        If You are a European Union consumer, you will benefit from any mandatory provisions of the law of the country in
        which You are resident.
      </p>

      <h2>United States Legal Compliance</h2>
      <p>
        You represent and warrant that (i) You are not located in a country that is subject to the United States
        government embargo, or that has been designated by the United States government as a "terrorist supporting"
        country, and (ii) You are not listed on any United States government list of prohibited or restricted parties.
      </p>

      <h2>Severability and Waiver</h2>
      <h3>Severability</h3>
      <p>
        If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and
        interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law
        and the remaining provisions will continue in full force and effect.
      </p>
      <h3>Waiver</h3>
      <p>
        Except as provided herein, the failure to exercise a right or to require performance of an obligation under
        these Terms shall not affect a party's ability to exercise such right or require such performance at any time
        thereafter nor shall the waiver of a breach constitute a waiver of any subsequent breach.
      </p>

      <h2>Translation Interpretation</h2>
      <p>
        These Terms and Conditions may have been translated if We have made them available to You on our Service. You
        agree that the original English text shall prevail in the case of a dispute.
      </p>

      <h2>Changes to These Terms and Conditions</h2>
      <p>
        We reserve the right, at Our sole discretion, to modify or replace these Terms at any time. If a revision is
        material We will make reasonable efforts to provide at least 30 days' notice prior to any new terms taking
        effect. What constitutes a material change will be determined at Our sole discretion.
      </p>
      <p>
        By continuing to access or use Our Service after those revisions become effective, You agree to be bound by the
        revised terms. If You do not agree to the new terms, in whole or in part, please stop using the Service.
      </p>

      <LegalContact about="these Terms and Conditions" />
    </LegalLayout>
  );
}
