import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-resources',
  imports: [CommonModule, RouterModule, MatIconModule, MatButtonModule, MatChipsModule],
  templateUrl: './resources.component.html',
  styleUrl: './resources.component.scss',
  standalone: true
})
export class ResourcesComponent {
  featured = [
    { icon: 'school', title: 'Stokvel Basics Guide', desc: 'A comprehensive introduction to stokvels — how they work, the different types and how to choose the right one for your goals.', tag: 'Guide', link: '/stokvel-basics' },
    { icon: 'play_circle', title: 'Getting Started Tutorial', desc: 'Step-by-step video walkthrough of creating your iKage account, setting up your first stokvel and inviting members.', tag: 'Tutorial', link: '/tutorials' },
    { icon: 'menu_book', title: 'Stokvel Glossary', desc: 'Definitions of all key terms you\'ll encounter when using iKage — from "contribution" to "payout cycle".', tag: 'Reference', link: '/glossary' },
  ];

  resources = [
    {
      category: 'Legal & Compliance',
      icon: 'gavel',
      items: [
        { title: 'POPIA Overview', desc: 'How iKage protects your personal data under the Protection of Personal Information Act.', link: '/popia', tag: 'Legal' },
        { title: 'Regulatory Framework', desc: 'The South African laws that govern stokvel operations and how iKage complies.', link: '/regulatory', tag: 'Legal' },
        { title: 'Compliance Centre', desc: 'Our full compliance posture — from KYC to transaction monitoring.', link: '/compliance', tag: 'Compliance' },
        { title: 'Terms of Service', desc: 'The complete terms governing your use of the iKage platform.', link: '/terms', tag: 'Legal' },
        { title: 'Privacy Policy', desc: 'Detailed information about how we collect, use and protect your data.', link: '/privacy-policy', tag: 'Legal' },
        { title: 'FSCA Information', desc: 'Information about the Financial Sector Conduct Authority and our registration.', link: '/fsca', tag: 'Regulatory' },
        { title: 'Disclaimer', desc: 'Important disclaimers about the use of iKage services.', link: '/disclaimer', tag: 'Legal' },
      ]
    },
    {
      category: 'Learning',
      icon: 'school',
      items: [
        { title: 'Stokvel Basics', desc: 'Everything you need to know about stokvels and how to get started.', link: '/stokvel-basics', tag: 'Guide' },
        { title: 'Tutorials', desc: 'Step-by-step guides to using every feature of the iKage platform.', link: '/tutorials', tag: 'Tutorial' },
        { title: 'Glossary', desc: 'Key terms and definitions for the iKage platform.', link: '/glossary', tag: 'Reference' },
        { title: 'FAQs', desc: 'Answers to the most commonly asked questions about iKage.', link: '/faq', tag: 'FAQ' },
        { title: 'Help Center', desc: 'Browse all help articles or search for specific topics.', link: '/help-center', tag: 'Support' },
      ]
    },
    {
      category: 'Company',
      icon: 'business',
      items: [
        { title: 'About iKage', desc: 'Our story, mission and the team behind South Africa\'s leading digital stokvel platform.', link: '/about-us', tag: 'Company' },
        { title: 'Security', desc: 'How we protect your account, data and funds with industry-leading security.', link: '/security', tag: 'Security' },
        { title: 'Press & Media', desc: 'News, press releases and media resources for journalists.', link: '/press', tag: 'Media' },
        { title: 'Blog', desc: 'Articles, tips and stories from the iKage community.', link: '/blog', tag: 'Blog' },
        { title: 'Contact Us', desc: 'Get in touch with our team for support or enquiries.', link: '/contact', tag: 'Support' },
      ]
    },
  ];

  tagColors: Record<string, string> = {
    'Guide': 'var(--brand-600)', 'Tutorial': 'var(--brand-600)', 'Reference': 'var(--brand-600)',
    'Legal': 'var(--gray-600)', 'Compliance': 'var(--gray-600)', 'Regulatory': 'var(--gray-600)',
    'FAQ': 'var(--brand-600)', 'Support': 'var(--brand-600)', 'Media': 'var(--brand-600)',
    'Blog': 'var(--brand-600)', 'Company': 'var(--brand-600)', 'Security': 'var(--gray-600)',
  };
}

