'use client';

import SummaryCard from './SummaryCard';
import { FaAws, FaAzure, FaGoogle, FaKubernetes } from 'react-icons/fa';
import { SiMicrosoftoffice } from 'react-icons/si';

const summaryData = [
  {
    Icon: FaAws,
    title: 'AWS Accounts',
    stats: [
      { label: 'Accounts', value: 0 },
      { label: 'Checks', value: 0 },
      { label: 'Failed', value: 0, color: 'text-prowler-red' },
      { label: 'Passed', value: 0, color: 'text-prowler-green' },
      { label: 'Muted', value: 0 },
    ],
  },
  {
    Icon: FaAzure,
    title: 'AZURE Subscriptions',
    stats: [
      { label: 'Subscriptions', value: 0 },
      { label: 'Checks', value: 0 },
      { label: 'Failed', value: 0, color: 'text-prowler-red' },
      { label: 'Passed', value: 0, color: 'text-prowler-green' },
      { label: 'Muted', value: 0 },
    ],
  },
  {
    Icon: FaGoogle,
    title: 'GCP Projects',
    stats: [
      { label: 'Projects', value: 0 },
      { label: 'Checks', value: 0 },
      { label: 'Failed', value: 0, color: 'text-prowler-red' },
      { label: 'Passed', value: 0, color: 'text-prowler-green' },
      { label: 'Muted', value: 0 },
    ],
  },
  {
    Icon: FaKubernetes,
    title: 'KUBERNETES Clusters',
    stats: [
      { label: 'Clusters', value: 0 },
      { label: 'Checks', value: 0 },
      { label: 'Failed', value: 0, color: 'text-prowler-red' },
      { label: 'Passed', value: 0, color: 'text-prowler-green' },
      { label: 'Muted', value: 0 },
    ],
  },
  {
    Icon: SiMicrosoftoffice,
    title: 'M365 Accounts',
    stats: [
      { label: 'Accounts', value: 1 },
      { label: 'Checks', value: 29 },
      { label: 'Failed', value: 30, color: 'text-prowler-red' },
      { label: 'Passed', value: 10, color: 'text-prowler-green' },
      { label: 'Muted', value: 0 },
    ],
  },
];

const SummaryCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mt-8">
      {summaryData.map((data, index) => (
        <SummaryCard key={index} {...data} />
      ))}
    </div>
  );
};

export default SummaryCards;
