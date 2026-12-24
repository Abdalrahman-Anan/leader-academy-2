export const services = [
  {key: 'ball', slug: 'ball-mastery', number: '01'},
  {key: 'intel', slug: 'game-intelligence', number: '02'},
  {key: 'match', slug: 'match-readiness', number: '03'},
  {key: 'elite', slug: 'elite-performance', number: '04'}
] as const;

export type Service = (typeof services)[number];
export type ServiceKey = Service['key'];
export type ServiceGender = 'men' | 'women';
export const assetRoot = '/assets/figma/concept-2';

export function pathwayImage(key: ServiceKey, gender: ServiceGender) {
  if (key === 'ball') return `${assetRoot}/path-ball${gender === 'women' ? '-women' : ''}.png`;
  return `${assetRoot}/service-detail-${key}-${gender}.png`;
}
