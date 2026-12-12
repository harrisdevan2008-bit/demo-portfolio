export interface ContactLink {
  id: string;
  label: string;
  value: string;
  href: string;
}

export interface ContactConfig {
  provider: 'formspree' | 'web3forms';
  /**
   * Formspree example: "https://formspree.io/f/yourFormId"
   * Web3Forms example: "https://api.web3forms.com/submit"
   */
  formEndpoint: string;
  /** Required only when provider === 'web3forms' */
  web3formsAccessKey?: string;
  email: string;
  phone: string;
  links: ContactLink[];
}

export const CONTACT_DATA: ContactConfig = {
  provider: 'formspree',
  formEndpoint: '[PLACEHOLDER: https://formspree.io/f/YOUR_FORM_ID]',
  web3formsAccessKey: '[PLACEHOLDER: YOUR_WEB3FORMS_ACCESS_KEY]',
  email: '[PLACEHOLDER: your.email@example.com]',
  phone: '[PLACEHOLDER: +00 00000 00000]',
  links: [
    {
      id: 'email',
      label: 'Email',
      value: '[PLACEHOLDER: your.email@example.com]',
      href: 'mailto:[PLACEHOLDER: your.email@example.com]',
    },
    {
      id: 'phone',
      label: 'Phone',
      value: '[PLACEHOLDER: +00 00000 00000]',
      href: 'tel:[PLACEHOLDER: +000000000000]',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: '[PLACEHOLDER: linkedin.com/in/your-handle]',
      href: '[PLACEHOLDER: https://linkedin.com/in/your-handle]',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: '[PLACEHOLDER: github.com/your-handle]',
      href: '[PLACEHOLDER: https://github.com/your-handle]',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      value: '[PLACEHOLDER: @your.handle]',
      href: '[PLACEHOLDER: https://instagram.com/your.handle]',
    },
  ],
};
