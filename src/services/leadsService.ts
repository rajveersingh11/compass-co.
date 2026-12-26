export type LeadStatus = 'New' | 'Contacted' | 'Quoted' | 'Booked';

export interface TravelLead {
  id: string;
  name: string;
  phone: string;
  destination: string;
  month: string;
  source: 'Custom Inquiry Form' | 'Quick Trip Finder' | 'Token Hold Request';
  status: LeadStatus;
  createdAt: string;
  notes?: string;
}

const STORAGE_KEY = 'compass_co_leads_v1';

const seedLeads: TravelLead[] = [
  {
    id: 'lead-101',
    name: 'Ananya Verma',
    phone: '+91 98201 44512',
    destination: 'Kashmir',
    month: 'March 2027',
    source: 'Custom Inquiry Form',
    status: 'Quoted',
    createdAt: '2026-12-25T11:30:00.000Z',
    notes: '4★ Hotel Tier • 2 Adults',
  },
  {
    id: 'lead-102',
    name: 'Siddharth Rao',
    phone: '+91 99104 77820',
    destination: 'Bali',
    month: 'April 2027',
    source: 'Token Hold Request',
    status: 'Booked',
    createdAt: '2026-12-25T16:15:00.000Z',
    notes: 'Honeymoon Pick • ₹5,000 hold ref CC-8492',
  },
  {
    id: 'lead-103',
    name: 'Priya & Kunal Shah',
    phone: '+91 98795 31204',
    destination: 'Vietnam',
    month: 'February 2027',
    source: 'Quick Trip Finder',
    status: 'New',
    createdAt: '2026-12-26T08:45:00.000Z',
    notes: '4 Adults, 1 Kid',
  },
];

function readStorage(): TravelLead[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seedLeads));
      return seedLeads;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : seedLeads;
  } catch {
    return seedLeads;
  }
}

function writeStorage(leads: TravelLead[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function fetchLeads(): TravelLead[] {
  return readStorage();
}

export function submitLead(input: {
  name: string;
  phone: string;
  destination: string;
  month: string;
  source: TravelLead['source'];
  notes?: string;
}): TravelLead {
  const leads = readStorage();
  const newLead: TravelLead = {
    id: `lead-${Date.now()}`,
    name: input.name.trim(),
    phone: input.phone.trim(),
    destination: input.destination.trim(),
    month: input.month,
    source: input.source,
    status: 'New',
    createdAt: new Date().toISOString(),
    notes: input.notes,
  };
  const updated = [newLead, ...leads];
  writeStorage(updated);
  return newLead;
}

export function updateLeadStatus(id: string, status: LeadStatus): TravelLead[] {
  const leads = readStorage();
  const updated = leads.map((lead) =>
    lead.id === id ? { ...lead, status } : lead
  );
  writeStorage(updated);
  return updated;
}

export function exportLeadsCsv(leads: TravelLead[]): void {
  const headers = ['ID', 'Name', 'Phone', 'Destination', 'Month', 'Source', 'Status', 'Created At', 'Notes'];
  const rows = leads.map((l) => [
    l.id,
    l.name,
    l.phone,
    l.destination,
    l.month,
    l.source,
    l.status,
    new Date(l.createdAt).toLocaleString('en-IN'),
    l.notes || '',
  ]);
  const csv = [headers, ...rows]
    .map((row) =>
      row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')
    )
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `compass-co-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
