import mongoose from "mongoose";
import { ClientReview } from "../src/schema/schema.js";

const reviewSeedData = [
  {
    name: "Ananya Malhotra",
    email: "ananyamalhotra@gmail.com",
    stars: 5,
    message: `When I first started sessions with Kiran  in Delhi, I was dealing with severe work burnout and constant overthinking. I used to doubt every decision I made and felt overwhelmed by even minor triggers.

Kiran  created such a safe, non-judgmental space from day one. She listens with complete patience and helps you see your thoughts from a calmer perspective. Slowly, I started understanding my emotional patterns and building healthier daily habits.

Today, I feel much more grounded, confident, and emotionally balanced. Thank you, Kiran , for your constant support and guidance—truly one of the best therapists in Delhi.`,
  },
  {
    name: "Raghav Khanna",
    email: "raghavkhanna@gmail.com",
    stars: 5,
    message:
      "Sometimes all you need is someone who listens carefully without judging you. Living in a fast-paced city like Delhi takes a toll, and Dr. Kiran ’s calm, empathetic approach made me feel genuinely heard and supported from the very first session.",
  },
  {
    name: "Megha Verma",
    email: "meghaverma@gmail.com",
    stars: 5,
    message: `I am truly grateful to Dr. Kiran  for being such a supportive and insightful psychologist throughout my healing journey. Her patience and warmth made it effortless for me to open up about things I had bottled up for years.

She gave me practical coping tools to manage daily anxiety and helped me look at myself with far more kindness. I have noticed a genuine shift in my emotional resilience and peace of mind.

Thank you, Dr. Kiran , for always making me feel understood and supported. ❤️`,
  },
  {
    name: "Siddharth Bansal",
    email: "siddharthbansal@gmail.com",
    stars: 4,
    message: `I reached out to Dr. Kiran  Roy for counselling when I was going through a very stressful phase with my career and sleep schedule in Delhi. Constant anxiety was affecting both my focus and physical health.

Dr. Kiran  listened calmly and helped me break down my worries step by step. She carries such reassuring, positive energy that every session left me feeling lighter and clearer in my head.

After 6 sessions, my sleep improved, my confidence returned, and I learned how to handle pressure without panicking. Thank you so much, Doctor, for your patience and encouragement. 🙏❤️`,
  },
  {
    name: "Simran Kaur",
    email: "simrankaur@gmail.com",
    stars: 5,
    message:
      "Reaching out to Kiran  was honestly the best decision I made for my mental well-being this year. She helped me untangle my overthinking, handle difficult family dynamics calmly, and build real clarity about my future.",
  },
  {
    name: "Kabir Tandon",
    email: "kabirtandon@gmail.com",
    stars: 5,
    message:
      "Kiran  has been wonderful to work with. She is attentive, warm, and genuinely perceptive. Instead of giving generic advice, she adapts every session to what you actually need at that moment.",
  },
  {
    name: "Pranav Goel",
    email: "pranavgoel@gmail.com",
    stars: 5,
    message:
      "Great experience overall and I saw a real, measurable difference in how I handle work stress and self-doubt. Very practical and insightful sessions. Would definitely recommend 🙌",
  },
  {
    name: "Divya Saxena",
    email: "divyasaxena@gmail.com",
    stars: 5,
    message:
      "She is extremely helpful and empathetic. When I began therapy, I was struggling with constant irritability and stress. She helped me identify my emotional triggers and manage them calmly.",
  },
  {
    name: "Kritika Agarwal",
    email: "kritikaagarwal@gmail.com",
    stars: 5,
    message: `I started taking sessions because I was struggling in my personal relationships and found it very hard to say no or express what I actually felt. I kept over-adjusting until I felt completely drained.

Working with Kiran  helped me recognize these patterns and understand where they came from. I learned how to communicate clearly and set healthy boundaries without feeling guilty. I feel stronger, lighter, and much more self-aware now. Highly recommended 🙂`,
  },
  {
    name: "Aarav Sethi",
    email: "aaravsethi@gmail.com",
    stars: 5,
    message: `A couple of months ago, I felt completely stuck emotionally and mentally exhausted by the daily rush in Delhi. Everything felt heavy and directionless.

That is when I booked my first consultation with Ms. Kiran  Roy. Right after the first session, I knew her approach was genuinely thoughtful and structured. Over the past few weeks, I have rediscovered clarity, self-belief, and a much healthier outlook toward life.

She is calm, compassionate, and remarkably perceptive. Truly grateful for how smoothly she guided me out of a very difficult phase.`,
  },
  {
    name: "Nandini Kapoor",
    email: "nandinikapoor@gmail.com",
    stars: 5,
    message: `She is truly wonderful. Her counselling approach and practical exercises helped me tremendously with anxiety. Highly recommend her to anyone looking for therapy in Delhi.`,
  },
];

async function seedReviews() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Reviews cannot be seeded in production.");
  }
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is required.");
  }

  await mongoose.connect(process.env.MONGODB_URI);
  const now = new Date();
  const operations = reviewSeedData.map(({ email, ...review }) => ({
    updateOne: {
      filter: { email },
      update: {
        $set: { ...review, email, updated_at: now },
        $setOnInsert: { created_at: now },
      },
      upsert: true,
    },
  }));
  const result = await ClientReview.bulkWrite(operations);
  console.log(
    `Reviews seeded: ${result.upsertedCount} inserted, ${result.modifiedCount} updated.`,
  );
}

try {
  await seedReviews();
} catch (error) {
  console.error(
    "Review seed failed:",
    error instanceof Error ? error.message : error,
  );
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
