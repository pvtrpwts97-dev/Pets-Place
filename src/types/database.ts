// Plain-English schema from the project brief, expressed as TypeScript types.
// These are hand-written to match supabase/schema.sql. If you change the SQL,
// update these too (or generate them with `supabase gen types typescript`).

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  verified: boolean;
  created_at: string;
};

export type Listing = {
  id: string;
  owner_id: string;
  species: string;
  breed: string | null;
  name: string;
  price: number | null;
  description: string | null;
  location_text: string | null;
  latitude: number | null;
  longitude: number | null;
  photos: string[];
  created_at: string;
  owner?: Profile;
};

export type LostFoundPost = {
  id: string;
  owner_id: string;
  status: "lost" | "found";
  species: string;
  animal_name: string | null;
  breed_description: string | null;
  area_text: string | null;
  date_occurred: string | null;
  notes: string | null;
  photos: string[];
  created_at: string;
  owner?: Profile;
};

export type Fundraiser = {
  id: string;
  owner_id: string;
  animal_name: string;
  story: string | null;
  clinic_name: string | null;
  goal_amount: number;
  amount_raised: number;
  photos: string[];
  created_at: string;
  owner?: Profile;
};

export type Donation = {
  id: string;
  fundraiser_id: string;
  donor_id: string | null;
  donor_name: string | null;
  amount: number;
  created_at: string;
};

export type Conversation = {
  id: string;
  listing_id: string | null;
  buyer_id: string;
  seller_id: string;
  created_at: string;
  listing?: Listing;
  buyer?: Profile;
  seller?: Profile;
};

export type Message = {
  id: string;
  conversation_id: string;
  sender_id: string;
  body: string;
  created_at: string;
};
