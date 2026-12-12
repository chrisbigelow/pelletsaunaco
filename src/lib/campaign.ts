// Founders' pre-order offer, shared by the product page and the nav.
export const campaign = {
  /** Regular price after the founders' batch, shown struck through next to the founders' price. */
  fullPrice: 3995,
  /** Founders' price for early reservations. */
  price: 3495,
  /** Refundable amount charged today. */
  deposit: 100,
  /** Stoves in the first batch at the founders' price. */
  batchSize: 100,
  /** Deposits received so far. Update as reservations come in; it drives the progress bars. */
  reserved: 0,
  /** Month production begins; each balance is charged as that stove goes into production. */
  productionMonth: 'June 2027',
  /** Estimated month the first deliveries begin (not when every stove arrives), shown wherever the buyer sees the price. Google requires it on pre-order pages. */
  shipMonth: 'June 2027',
  /** First day of shipMonth as an ISO date, for the product page's structured data. Keep in sync with shipMonth. */
  shipDate: '2027-06-01',
  /** Flat shipping to the contiguous US, charged with the balance. */
  contiguousShipping: 99,
  /** Days after delivery a stove can be returned; the buyer pays return shipping. */
  returnDays: 30,
};

export const savings = campaign.fullPrice - campaign.price;
export const balance = campaign.price - campaign.deposit;

export const usd = (n: number) => `$${n.toLocaleString('en-US')}`;

/** Shipping terms, shown wherever the buyer sees the price or enters an address. */
export const shippingTerms = `We currently sell only to the US and Canada. ${usd(campaign.contiguousShipping)} shipping to the contiguous US, or free pickup from Fergus Falls, MN. Shipping to Alaska, Hawaii, or Canada is calculated transparently at production time based on your location.`;

// Every Reserve button goes to the order page.
export const reserveHref = '/reserve';

/** What founders get with their reservation; shown on the product and order pages. */
export const founderPerks = [
  { icon: 'medal', title: 'Numbered founders’ medallion', body: 'A medallion stamped with your stove’s build number, mounted on the body of your stove.' },
  { icon: 'gift', title: 'Founders’ sauna hat', body: 'A wool sauna hat to keep your head cool on the top bench.' },
  { icon: 'users', title: 'Founders’ community', body: 'A private email list plus forum and chat with our team and fellow first-run owners.' },
] as const;
