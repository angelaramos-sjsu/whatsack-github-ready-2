import { CommunityProgram } from '../community/types';

const unknownAccessibility = {
  wheelchair: null,
  transit: null,
  transportationAssistance: null,
  caregiverWelcome: null,
  notes: null
};

const noTime = { timeSlots: null, days: null, detail: null };
const noContact = {
  phone: null,
  phoneStatus: 'unconfirmed' as const,
  contactPerson: null,
  email: null,
  howToJoin: null
};

export const communityPrograms: CommunityProgram[] = [
  {
    id: 'dir-cupertino-senior-center',
    recordType: 'directory',
    organization: 'Cupertino Senior Center',
    activityName: { en: 'Senior center drop-in programs', es: 'Programas abiertos del centro para mayores' },
    description: {
      en: 'The City of Cupertino lists a senior center at this address. Activities, hours, cost and language support are not confirmed in this prototype — check the official website or call before visiting.',
      es: 'La Ciudad de Cupertino indica un centro para adultos mayores en esta dirección. Las actividades, horarios, costos e idiomas no están confirmados en este prototipo; consulte el sitio oficial o llame antes de ir.'
    },
    city: 'Cupertino',
    zip: '95014',
    address: '21251 Stevens Creek Blvd., Cupertino, CA 95014',
    virtual: false,
    interests: ['other'],
    audiences: ['older-adults'],
    offersVolunteering: false,
    languages: null,
    time: noTime,
    cost: { free: null, detail: null },
    accessibility: unknownAccessibility,
    contact: noContact,
    officialSource: 'https://cupertino.gov/Parks-Recreation/Senior-Center',
    lastVerified: null,
    verification: 'unconfirmed',
    verificationNote: {
      en: 'Real organization from the project directory. Program details not confirmed in this prototype.',
      es: 'Organización real del directorio del proyecto. Los detalles del programa no están confirmados en este prototipo.'
    }
  },
  {
    id: 'dir-mountain-view-senior-center',
    recordType: 'directory',
    organization: 'Mountain View Senior Center',
    activityName: { en: 'Senior center drop-in programs', es: 'Programas abiertos del centro para mayores' },
    description: {
      en: 'The City of Mountain View lists a senior center at this address. Activities, hours, cost and language support are not confirmed in this prototype — check the official website or call before visiting.',
      es: 'La Ciudad de Mountain View indica un centro para adultos mayores en esta dirección. Las actividades, horarios, costos e idiomas no están confirmados en este prototipo; consulte el sitio oficial o llame antes de ir.'
    },
    city: 'Mountain View',
    zip: '94040',
    address: '266 Escuela Ave., Mountain View, CA 94040',
    virtual: false,
    interests: ['other'],
    audiences: ['older-adults'],
    offersVolunteering: false,
    languages: null,
    time: noTime,
    cost: { free: null, detail: null },
    accessibility: unknownAccessibility,
    contact: noContact,
    officialSource: 'https://mountainview.gov/senior-center',
    lastVerified: null,
    verification: 'unconfirmed',
    verificationNote: {
      en: 'Real organization from the project directory. Program details not confirmed in this prototype.',
      es: 'Organización real del directorio del proyecto. Los detalles del programa no están confirmados en este prototipo.'
    }
  },
  {
    id: 'dir-barbara-lee-senior-center',
    recordType: 'directory',
    organization: 'Barbara Lee Senior Center',
    activityName: { en: 'Senior center drop-in programs', es: 'Programas abiertos del centro para mayores' },
    description: {
      en: 'The City of Milpitas lists a senior center at this address. Activities, hours, cost and language support are not confirmed in this prototype — check the official website or call before visiting.',
      es: 'La Ciudad de Milpitas indica un centro para adultos mayores en esta dirección. Las actividades, horarios, costos e idiomas no están confirmados en este prototipo; consulte el sitio oficial o llame antes de ir.'
    },
    city: 'Milpitas',
    zip: '95035',
    address: '40 N. Milpitas Blvd., Milpitas, CA 95035',
    virtual: false,
    interests: ['other'],
    audiences: ['older-adults'],
    offersVolunteering: false,
    languages: null,
    time: noTime,
    cost: { free: null, detail: null },
    accessibility: unknownAccessibility,
    contact: noContact,
    officialSource: 'https://milpitas.gov/797/Adult-Programs',
    lastVerified: null,
    verification: 'unconfirmed',
    verificationNote: {
      en: 'Real organization from the project directory. Program details not confirmed in this prototype.',
      es: 'Organización real del directorio del proyecto. Los detalles del programa no están confirmados en este prototipo.'
    }
  },
  {
    id: 'dir-avenidas-bryant',
    recordType: 'directory',
    organization: 'Avenidas @450 Bryant',
    activityName: { en: 'Older adult programs and services', es: 'Programas y servicios para adultos mayores' },
    description: {
      en: 'Avenidas is listed in the project directory at this address. Specific activities, hours, cost and language support are not confirmed in this prototype — check the official website or call before visiting.',
      es: 'Avenidas aparece en el directorio del proyecto en esta dirección. Las actividades específicas, horarios, costos e idiomas no están confirmados en este prototipo; consulte el sitio oficial o llame antes de ir.'
    },
    city: 'Palo Alto',
    zip: '94301',
    address: '450 Bryant St., Palo Alto, CA 94301',
    virtual: false,
    interests: ['other'],
    audiences: ['older-adults'],
    offersVolunteering: false,
    languages: null,
    time: noTime,
    cost: { free: null, detail: null },
    accessibility: unknownAccessibility,
    contact: noContact,
    officialSource: 'https://avenidas.org',
    lastVerified: null,
    verification: 'unconfirmed',
    verificationNote: {
      en: 'Real organization from the project directory. Program details not confirmed in this prototype.',
      es: 'Organización real del directorio del proyecto. Los detalles del programa no están confirmados en este prototipo.'
    }
  },
  {
    id: 'dir-campbell-adult-center',
    recordType: 'directory',
    organization: 'Campbell Adult Center',
    activityName: { en: 'Adult center programs', es: 'Programas del centro para adultos' },
    description: {
      en: 'The City of Campbell lists an adult center at this address. Activities, hours, cost and language support are not confirmed in this prototype — check the official website or call before visiting.',
      es: 'La Ciudad de Campbell indica un centro para adultos en esta dirección. Las actividades, horarios, costos e idiomas no están confirmados en este prototipo; consulte el sitio oficial o llame antes de ir.'
    },
    city: 'Campbell',
    zip: '95008',
    address: '1 W. Campbell Ave., C-33, Campbell, CA 95008',
    virtual: false,
    interests: ['other'],
    audiences: ['older-adults', 'all-ages'],
    offersVolunteering: false,
    languages: null,
    time: noTime,
    cost: { free: null, detail: null },
    accessibility: unknownAccessibility,
    contact: noContact,
    officialSource: 'https://campbellca.gov/adultcenter',
    lastVerified: null,
    verification: 'unconfirmed',
    verificationNote: {
      en: 'Real organization from the project directory. Program details not confirmed in this prototype.',
      es: 'Organización real del directorio del proyecto. Los detalles del programa no están confirmados en este prototipo.'
    }
  },
  {
    id: 'dir-los-altos-adult-50',
    recordType: 'directory',
    organization: 'Los Altos Adult 50+ Program',
    activityName: { en: 'Adult 50+ programs', es: 'Programas para adultos de 50 años o más' },
    description: {
      en: 'The City of Los Altos lists an Adult 50+ program at this address. Activities, hours, cost and language support are not confirmed in this prototype — check the official website or call before visiting.',
      es: 'La Ciudad de Los Altos indica un programa para adultos de 50 años o más en esta dirección. Las actividades, horarios, costos e idiomas no están confirmados en este prototipo; consulte el sitio oficial o llame antes de ir.'
    },
    city: 'Los Altos',
    zip: '94022',
    address: '97 Hillview Ave., Los Altos, CA 94022',
    virtual: false,
    interests: ['other'],
    audiences: ['older-adults'],
    offersVolunteering: false,
    languages: null,
    time: noTime,
    cost: { free: null, detail: null },
    accessibility: unknownAccessibility,
    contact: noContact,
    officialSource: 'https://losaltosca.gov/664/Adult-50-Program',
    lastVerified: null,
    verification: 'unconfirmed',
    verificationNote: {
      en: 'Real organization from the project directory. Program details not confirmed in this prototype.',
      es: 'Organización real del directorio del proyecto. Los detalles del programa no están confirmados en este prototipo.'
    }
  }
];
