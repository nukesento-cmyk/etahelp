export const navItems = {
    main: [
      { label: 'Home', path: '/', icon: 'home' },
      { label: 'Apply Now', path: '/apply', icon: 'file', isPrimary: true },
      { label: 'Track Status', path: '/track', icon: 'search' },
      { label: 'Blog', path: '/blog', icon: 'book' },
      { label: 'Partners', path: '/partner', icon: 'users' },
      { label: 'About', path: '/about', icon: 'info' },
      { label: 'Contact', path: '/contact', icon: 'mail' },
    ],
    footer: {
      columns: [
        {
          title: 'Quick Links',
          links: [
            { label: 'Apply for eTA', path: '/apply' },
            { label: 'Track Application', path: '/track' },
            { label: 'Partner Program', path: '/partner' },
            { label: 'Blog', path: '/blog' },
          ],
        },
        {
          title: 'Support',
          links: [
            { label: 'FAQ', path: '/faq' },
            { label: 'Contact Us', path: '/contact' },
            { label: 'Privacy Policy', path: '/privacy' },
            { label: 'Terms of Service', path: '/terms' },
          ],
        },
        {
          title: 'Company',
          links: [
            { label: 'About Us', path: '/about' },
            { label: 'Blog', path: '/blog' },
            { label: 'Partner Program', path: '/partner' },
          ],
        },
      ],
    },
    admin: [
      { label: 'Dashboard', path: '/admin', icon: 'dashboard' },
      { label: 'Applications', path: '/admin/applications', icon: 'file' },
      { label: 'Partners', path: '/admin/partners', icon: 'users' },
      { label: 'Blog', path: '/admin/blog', icon: 'book' },
      { label: 'SEO', path: '/admin/seo', icon: 'search' },
      { label: 'Settings', path: '/admin/settings', icon: 'settings' },
    ],
  };