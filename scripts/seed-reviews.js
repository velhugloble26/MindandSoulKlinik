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
    message: `I reached out to Dr. Kiran for counselling when I was going through a very stressful phase with my career and sleep schedule in Delhi. Constant anxiety was affecting both my focus and physical health.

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

That is when I booked my first consultation with Ms. Kiran. Right after the first session, I knew her approach was genuinely thoughtful and structured. Over the past few weeks, I have rediscovered clarity, self-belief, and a much healthier outlook toward life.

She is calm, compassionate, and remarkably perceptive. Truly grateful for how smoothly she guided me out of a very difficult phase.`,
  },
  {
    name: "Nandini Kapoor",
    email: "nandinikapoor@gmail.com",
    stars: 5,
    message: `She is truly wonderful. Her counselling approach and practical exercises helped me tremendously with anxiety. Highly recommend her to anyone looking for therapy in Delhi.`,
  },
  {
    name: "Shalini Saxena",
    email: "shalini.saxena@gmail.com",
    stars: 5,
    message: "Kiran Mam has a compassionate and understanding approach. I appreciated having a safe space to discuss my concerns and explore ways to improve my emotional wellbeing."
  },
  {
    name: "Mansi Trehan",
    email: "mansi.trehan@gmail.com",
    stars: 5,
    message: "The counselling experience was thoughtful and comfortable. I found the sessions helpful in understanding my emotions and developing a healthier perspective towards everyday challenges."
  },
  {
    name: "Akanksha Rao",
    email: "akanksha.rao@gmail.com",
    stars: 5,
    message: "I appreciate Kiran Mam's patience and ability to listen carefully. Her approach encouraged me to reflect on my thoughts and understand certain behavioural patterns."
  },
  {
    name: "Swati Bhardwaj",
    email: "swati.bhardwaj@gmail.com",
    stars: 5,
    message: "I was looking for professional emotional support and appreciated the welcoming environment at Mind And Soul Klinic. The sessions gave me a better understanding of my concerns."
  },
  {
    name: "Parul Khurana",
    email: "parul.khurana@gmail.com",
    stars: 5,
    message: "Kiran Mam is very approachable and empathetic. I felt comfortable discussing personal challenges and appreciated her thoughtful guidance throughout the counselling process."
  },
  {
    name: "Niharika Bose",
    email: "niharika.bose@gmail.com",
    stars: 5,
    message: "The sessions helped me reflect on my stress, emotional reactions and personal expectations. I appreciate the practical approach and supportive atmosphere."
  },
  {
    name: "Garima Thakur",
    email: "garima.thakur@gmail.com",
    stars: 5,
    message: "I wanted to understand my anxiety and recurring negative thoughts. Kiran Mam helped me explore these concerns in a calm and non-judgemental environment."
  },
  {
    name: "Surbhi Anand",
    email: "surbhi.anand@gmail.com",
    stars: 5,
    message: "A positive experience with Mind And Soul Klinic. The counselling sessions encouraged self-awareness and helped me look at personal situations more constructively."
  },
  {
    name: "Ritika Dutta",
    email: "ritika.dutta@gmail.com",
    stars: 5,
    message: "I appreciate how patiently Kiran Mam understands individual concerns. Her counselling approach made it easier for me to discuss things I had difficulty expressing."
  },
  {
    name: "Ayesha Siddiqui",
    email: "ayesha.siddiqui@gmail.com",
    stars: 5,
    message: "I was struggling with emotional stress and wanted professional guidance. The sessions provided an opportunity to understand my feelings and work on healthier coping habits."
  },
  {
    name: "Bhavna Malhotra",
    email: "bhavna.malhotra@gmail.com",
    stars: 5,
    message: "Kiran Mam creates a comfortable environment where you can openly discuss your concerns. I appreciated her attentive listening and thoughtful counselling."
  },
  {
    name: "Sonal Aggarwal",
    email: "sonal.aggarwal@gmail.com",
    stars: 5,
    message: "The sessions helped me think more clearly about my personal challenges and relationships. I appreciate the guidance and the emphasis on understanding emotional patterns."
  },
  {
    name: "Charu Bhatia",
    email: "charu.bhatia@gmail.com",
    stars: 5,
    message: "I had a comfortable experience at Mind And Soul Klinic. Kiran Mam is understanding and professional, and I appreciated the space to discuss my emotional concerns."
  },
  {
    name: "Prerna Kulkarni",
    email: "prerna.kulkarni@gmail.com",
    stars: 5,
    message: "I found the counselling sessions useful for improving my self-awareness and understanding my reactions. Kiran Mam has a calm and supportive approach."
  },
  {
    name: "Tanya Wadhwa",
    email: "tanya.wadhwa@gmail.com",
    stars: 5,
    message: "I appreciated the way Kiran Mam approached my concerns with patience and empathy. The sessions encouraged me to reflect on my thoughts and personal boundaries."
  },
  {
    name: "Rashmi Chandra",
    email: "rashmi.chandra@gmail.com",
    stars: 5,
    message: "Finding the right counselling support matters, and I appreciated the professional environment here. The sessions helped me explore my concerns without feeling judged."
  },
  {
    name: "Pallavi Desai",
    email: "pallavi.desai@gmail.com",
    stars: 5,
    message: "Kiran Mam listens carefully and offers thoughtful perspectives. I appreciated the focus on understanding the reasons behind emotional challenges rather than just their symptoms."
  },
  {
    name: "Srishti Yadav",
    email: "srishti.yadav@gmail.com",
    stars: 5,
    message: "A welcoming and supportive counselling experience. I appreciated the opportunity to discuss my concerns and work towards better emotional understanding."
  },
  {
    name: "Komal Sethi",
    email: "komal.sethi@gmail.com",
    stars: 5,
    message: "I was looking for guidance with personal and relationship concerns. The sessions helped me reflect on communication, expectations and healthier ways of handling difficult situations."
  },
  {
    name: "Maithili Sen",
    email: "maithili.sen@gmail.com",
    stars: 5,
    message: "My experience with Kiran Mam was positive. Her empathetic listening and thoughtful approach made the counselling sessions comfortable and meaningful."
  }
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
