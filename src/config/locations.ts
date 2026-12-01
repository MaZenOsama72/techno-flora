export interface DistributionLocation {
  id: string;
  regionKey: string;
  governorateKey: string;
  statusKey: string;
  addressKey: string;
  availabilityKey: string;
  isAnnounced: boolean;
}

/**
 * Editable distribution and availability slots.
 * Update entries here once official branches or authorized distributors are finalized.
 */
export const DISTRIBUTION_LOCATIONS: DistributionLocation[] = [
  {
    id: 'slot-1',
    regionKey: 'distribution.slots.slot1.region',
    governorateKey: 'distribution.slots.slot1.governorate',
    statusKey: 'distribution.locationTba',
    addressKey: 'distribution.addressTba',
    availabilityKey: 'distribution.availabilityInquiry',
    isAnnounced: false,
  },
  {
    id: 'slot-2',
    regionKey: 'distribution.slots.slot2.region',
    governorateKey: 'distribution.slots.slot2.governorate',
    statusKey: 'distribution.locationTba',
    addressKey: 'distribution.addressTba',
    availabilityKey: 'distribution.availabilityInquiry',
    isAnnounced: false,
  },
  {
    id: 'slot-3',
    regionKey: 'distribution.slots.slot3.region',
    governorateKey: 'distribution.slots.slot3.governorate',
    statusKey: 'distribution.locationTba',
    addressKey: 'distribution.addressTba',
    availabilityKey: 'distribution.availabilityInquiry',
    isAnnounced: false,
  },
];
