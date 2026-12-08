const sidebars = {
  sidebarPortfolio: [
    {
        type: 'doc',
        id: 'portfolio/index',
        label: 'Overview',
        className: 'portfolio-sidebar-item nav-group',
    },
    {
        type: 'category',
        label: 'Coding',
        className: 'nav-group nav-group--coding',
        collapsed: true,
        items: [
          {
              type: 'doc',
              id: 'portfolio/most-impactful-software-engineering',
              label: 'Most impactful coding',
              className: 'portfolio-sidebar-item',
          },
          {
              type: 'doc',
              id: 'portfolio/most-impactful-automating',
              label: 'Most impactful automating',
              className: 'portfolio-sidebar-item',
          },
          {
              type: 'doc',
              id: 'portfolio/coding-tools-and-stack',
              label: 'Coding tools and stack',
              className: 'portfolio-sidebar-item',
          },
        ]
    },
    {
        type: 'category',
        label: 'DevRel',
        className: 'nav-group nav-group--devrel',
        collapsed: true,
        items: [
          {
              type: 'doc',
              id: 'portfolio/developer-advocacy',
              label: 'Developer advocacy',
              className: 'portfolio-sidebar-item',
          },
          {
              type: 'doc',
              id: 'portfolio/events-and-communities',
              label: 'Events & communities',
              className: 'portfolio-sidebar-item',
          },
          {
              type: 'doc',
              id: 'portfolio/sdk-for-developers',
              label: 'SDK for developers',
              className: 'portfolio-sidebar-item',
          },
          {
              type: 'doc',
              id: 'portfolio/kb-articles',
              label: 'KB articles',
              className: 'portfolio-sidebar-item',
          },
        ]
    },
    { 
        type: 'category',
        label: 'Writing',
        className: 'nav-group nav-group--writing',
        collapsed: true,
        items: [
          {
              type: 'doc',
              id: 'portfolio/five-favorite',
              label: '5 favorite samples',
              className: 'portfolio-sidebar-item',
          },
          {
              type: 'doc',
              id: 'portfolio/most-impactful-tech-writing',
              label: 'Most impactful tech writing',
              className: 'portfolio-sidebar-item'
          },
          {
              type: 'doc',
              id: 'portfolio/guides-api-reference',
              label: 'Guides and API reference',
              className: 'portfolio-sidebar-item',
          },
          {
              type: 'doc',
              id: 'portfolio/writing-tools-and-stack',
              label: 'Writing tools and stack',
              className: 'portfolio-sidebar-item',
          },
          {
              type: 'doc',
              id: 'portfolio/before-and-after',
              label: 'Before-and-After',
              className: 'portfolio-sidebar-item',
          },
          {
            type: 'doc',
            id: 'portfolio/most-impactful-ux-ui',
            label: 'Most impactful UX/UI',
            className: 'portfolio-sidebar-item',
          },
          {
              type: 'doc',
              id: 'portfolio/diagrams',
              label: 'Diagrams and flows',
              className: 'portfolio-sidebar-item',
          },
          {
            type: 'doc',
            id: 'portfolio/archived-work',
            label: 'Archive of all work samples',
            className: 'portfolio-sidebar-item',
          },
        ]
    },
    {
        type: 'category',
        label: 'Training',
        className: 'nav-group nav-group--training',
        collapsed: true,
        items: [
          {
            type: 'doc',
            id: 'portfolio/most-impactful-training',
            label: 'Most impactful training',
            className: 'portfolio-sidebar-item',
          },
          {
              type: 'doc',
              id: 'portfolio/training',
              label: 'Training and ID',
              className: 'portfolio-sidebar-item sidebar-label-newlines',
          },
          {
              type: 'doc',
              id: 'portfolio/training-tools-and-stack',
              label: 'Training Tools and Stack',
              className: 'portfolio-sidebar-item',
          },
        ],
    },
    {
        type: 'category',
        label: 'Recommendations',
        className: 'nav-group',
        collapsed: true,
        items: [
        {
          type: 'doc',
          id: 'portfolio/recommendations-writer',
          label: 'Technical Writer',
          className: 'portfolio-sidebar-item',
        },
        {
          type: 'doc',
          id: 'portfolio/recommendations-coder',
          label: 'Software Engineer',
          className: 'portfolio-sidebar-item',
        },
        {
          type: 'doc',
          id: 'portfolio/recommendations-trainer',
          label: 'Trainer / Teacher',
          className: 'portfolio-sidebar-item',
        },
      ]
    }
  ],
  sidebarAtelioGuides: [
    {
      type: 'category',
      label: 'Developer guides',
      items: [
        {
          type: 'category',
          label: 'Getting started',
          items: [
            {
              type: 'doc',
              id: 'atelio/getting-started/client-config',
              label: 'Client Configuration',
            },
            {
              type: 'doc',
              id: 'atelio/getting-started/quickstart',
              label: 'Quickstart',
            },
            {
              type: 'doc',
              id: 'atelio/getting-started/postman-collection',
              label: 'Postman',
            },
            {
              type: 'doc',
              id: 'atelio/getting-started/sandbox-vs-production',
              label: 'Sandbox vs Production',
            },
            {
              type: 'category',
              label: 'Webhooks',
              items: [
                {
                  type: 'doc',
                  id: 'atelio/webhooks/webhook',
                  label: 'Webhook introduction',
                },
                {
                  type: 'doc',
                  id: 'atelio/webhooks/webhook-events',
                  label: 'Webhook events',
                },
                {
                  type: 'doc',
                  id: 'atelio/webhooks/webhook-payloads',
                  label: 'Webhook payloads',
                },
                {
                  type: 'doc',
                  id: 'atelio/webhooks/webhook-subscriptions',
                  label: 'Webhook subscriptions',
                },
                {
                  type: 'doc',
                  id: 'atelio/webhooks/webhook-requests',
                  label: 'Webhook requests',
                },
                {
                  type: 'doc',
                  id: 'atelio/webhooks/testing-webhooks',
                  label: 'Testing webhooks',
                }
              ]
            }, // Webhooks
            {
              type: 'doc',
              id: 'atelio/getting-started/errors',
              label: 'Errors',
            },
            {
              type: 'doc',
              id: 'atelio/getting-started/glossary',
              label: 'Glossary',
            },
            {
              type: 'doc',
              id: 'atelio/getting-started/faq',
              label: 'FAQ',
            }
          ], 

        }, // Getting started
        {
          type: 'category',
          label: 'Widgets',
          items: [
            {
              type: 'doc', 
              id: 'atelio/widgets/consumer-secured-charge-card',
              label: 'Consumer secured charge card',
            },
            {
              type: 'doc',
              id: 'atelio/widgets/pay-by-bank-app-overview',
              label: 'Pay by Bank app overview',
            }
          ]
        }, // Widgets
        {
          type: 'category',
          label: 'Customer',
          items: [
            {
              type: 'doc',
              id: 'atelio/customer/kyc',
              label: 'KYC',
            },
            {
              type: 'doc',
              id: 'atelio/customer/start-kyc-process',
              label: 'Start KYC process',
            },
            {
              type: 'doc',
              id: 'atelio/customer/kyc-sandbox-scenarios',
              label: 'KYC sandbox scenarios',
            },
            {
              type: 'doc',
              id: 'atelio/customer/upload-kyc-documentation',
              label: 'Upload KYC documentation',
            },
            {
              type: 'doc',
              id: 'atelio/customer/customer-onboarding',
              label: 'Customer onboarding',
            }
          ]
        }, // Customer
        {
          type: 'category',
          label: 'Business',
          items: [
            {
              type: 'doc',
              id: 'atelio/business/manage-business',
              label: 'Manage business',
            },
            {
              type: 'doc',
              id: 'atelio/business/ef-kyb',
              label: 'KYB',
            },
            {
              type: 'doc',
              id: 'atelio/business/business-onboarding',
              label: 'Business onboarding',
            },
            {
              type: 'doc',
              id: 'atelio/business/beneficial-owners',
              label: 'Beneficial owners',
            }
          ]
        },
        {
          type: 'category',
          label: 'Accounts',
          items: [
            {
              type: 'doc',
              id: 'atelio/accounts/account-overview',
              label: 'Accounts overview',
            },
            {
              type: 'doc',
              id: 'atelio/accounts/credit-accounts',
              label: 'Credit accounts',
            },
            {
              type: 'doc',
              id: 'atelio/accounts/deposit-accounts',
              label: 'Deposit accounts',
            },
            {
              type: 'doc',
              id: 'atelio/accounts/link-an-external-account',
              label: 'External accounts with Plaid',
            },
            {
              type: 'doc',
              id: 'atelio/accounts/external-accounts-sdk',
              label: 'External accounts SDK',
            },
            {
              type: 'doc',
              id: 'atelio/accounts/sdk-documentation',
              label: 'SDK documentation',
            },
            {
              type: 'doc',
              id: 'atelio/accounts/account-statements',
              label: 'Account statements',
            }
          ]
        }, // Accounts
        {
          type: 'category',
          label: 'Cards',
          items: [
            {
              type: 'doc',
              id: 'atelio/cards/secured-charge-card-overview',
              label: 'Secured charge card',
            },
            {
              type: 'doc',
              id: 'atelio/cards/consumer-secured-charge-card',
              label: 'Consumer secured charge card',
            },
            {
              type: 'doc',
              id: 'atelio/cards/commercial-secured-charge-card',
              label: 'Commercial secured charge card',
            },
            {
              type: 'doc',
              id: 'atelio/cards/multi-card',
              label: 'Multi-card',
            },
            {
              type: 'doc',
              id: 'atelio/cards/manage-cards',
              label: 'Manage cards',
            },
            {
              type: 'doc',
              id: 'atelio/cards/card-reissue-faq',
              label: 'Card reissue FAQ',
            },
            {
              type: 'doc',
              id: 'atelio/cards/ateliocards-sdk',
              label: 'Atelio cards SDK',
            }
          ]
        }, // Cards
        {
          type: 'category',
          label: 'Identity',
          items: [
            {
              type: 'doc',
              id: 'atelio/identity/identity-overview',
              label: 'Identity overview',
            },
            {
              type: 'doc',
              id: 'atelio/identity/identity-integration-guide',
              label: 'Identity integration guide',
            },
            {
              type: 'doc',
              id: 'atelio/identity/identity-user-guide',
              label: 'Identity user guide',
            },
            {
              type: 'doc',
              id: 'atelio/identity/pricing-and-bundling',
              label: 'Pricing and bundling',
            }
          ]
        },
        {
          type: 'category',
          label: 'Money movement',
          items: [
            {
              type: 'doc',
              id: 'atelio/money-movement/pay-by-bank-payments',
              label: 'Pay by Bank payments',
            },
            {
              type: 'doc',
              id: 'atelio/money-movement/money-movement',
              label: 'Money movement',
            },
            {
              type: 'category',
              label: 'Transactions',
              items: [
                {
                  type: 'doc',
                  id: 'atelio/money-movement/transactions-overview',
                  label: 'Transactions overview',
                },
                {
                  type: 'doc',
                  id: 'atelio/money-movement/payment-types',
                  label: 'Payment types',
                },
                {
                  type: 'doc',
                  id: 'atelio/money-movement/mcc-codes-and-descriptions',
                  label: 'MCC codes and descriptions',
                }
              ]
            },
            {
              type: 'category',
              label: 'Account transfers',
              items: [
                {
                  type: 'doc',
                  id: 'atelio/money-movement/account-transfers',
                  label: 'Account transfers',
                },
                {
                  type: 'doc',
                  id: 'atelio/money-movement/ach-transfers',
                  label: 'ACH transfers',
                },
                {
                  type: 'doc',
                  id: 'atelio/money-movement/making-ach-transfers',
                  label: 'Making ACH transfers',
                },
                {
                  type: 'doc',
                  id: 'atelio/money-movement/ach-return-codes',
                  label: 'ACH return codes',
                },
                {
                  type: 'doc',
                  id: 'atelio/money-movement/account-fund-transfers',
                  label: 'Creating a transfer',
                },
                {
                  type: 'doc',
                  id: 'atelio/money-movement/make-a-payment',
                  label: 'Make a payment',
                },
              ] 
            } // Account transfers
          ] 
        }, // Money movement
        {
          type: 'category',
          label: 'Developers',
          items: [
            {
              type: 'doc',
              id: 'atelio/developers/error-handling',
              label: 'Error handling'
            },
            {
              type: 'doc',
              id: 'atelio/developers/hmac-signature',
              label: 'HMAC signature',
            },
            {
              type: 'doc',
              id: 'atelio/developers/api-headers',
              label: 'API headers',
            },
            {
              type: 'doc',
              id: 'atelio/developers/web-sdk-documentation',
              label: 'Web SDK documentation',
            },
          ]
        }, // Developers
      ] 
    }, // Atelio developer guides
    {
      type: 'html',
      value: '<div class="sidebar-spacer"></div>', // Use a custom class
      defaultStyle: true, // Optional: applies default Docusaurus sidebar item styling
    },
    {
      type: 'category',
      label: 'API reference',
      items: [
        {
        type: 'doc',
        id: 'atelio/client-config',
        label: 'atelio_api_client-config',
        }      
      ]      
    } 
  ], // sidebarAtelioGuides

    sidebarNium: [
    {
      type: 'category',
      label: 'Nium Developer guides',
      items: [
        {
          type: 'category',
          label: `Getting started`,
          items: [
            {
              type: 'doc',
              id: 'nium/client-config',
              label: 'nium_dev_client-config',
            }
          ]
        }
      ]
    },
    {
      type: 'category',
      label: 'API reference',
      items: [
        {
        type: 'doc',
        id: 'nium/prefund-account',
        label: 'Prefund account',
        },
      ]      
    } // end sidebarNium
  ],
    sidebarCouchbase: [
    {
      type: 'category',
      label: 'Couchbase Developer guides',
      items: [
        {
          type: 'category',
          label: `Getting started`,
          items: [
            {
              type: 'doc',
              id: 'couchbase/client-config',
              label: 'cb_dev_client-config',
            }
          ]
        }
      ]
    },
    {
      type: 'category',
      label: 'API reference',
      items: [
        {
        type: 'doc',
        id: 'couchbase/client-config',
        label: 'cb_api_client-config',
        }      
      ]      
    } 
  ],
      sidebarSolar: [
    {
      type: 'doc',
      id: 'solar/index',
      label: 'Introduction',
    },
    {
      type: 'doc',
      id: 'solar/mistakes',
      label: 'Our solar mistakes',
    },
    {
      type: 'doc',
      id: 'solar/what-we-learned',
      label: 'What we learned',
    },
    {
      type: 'doc',
      id: 'solar/before-you-install',
      label: 'Before installing solar',
    },
    {
      type: 'doc',
      id: 'solar/faq',
      label: 'FAQ',
    },
    {
      type: 'doc',
      id: 'solar/electric-appliances',
      label: 'Electric appliances',
    },
    {
      type: 'doc',
      id: 'solar/appendix',
      label: 'Appendix',
    },
  ]
};
export default sidebars;