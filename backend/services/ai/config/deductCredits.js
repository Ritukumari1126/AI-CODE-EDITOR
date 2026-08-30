// import dotenv from "dotenv"
// dotenv.config()

// export const deductCredits = async (
//   userId,
//   amount
// ) => {
//   const response = await fetch(
//     `${process.env.AUTH_SERVICE_URL}/credits/deduct`,
//     {
//       method: "POST",

//       headers: {
//         "Content-Type": "application/json",
//       },

//       body: JSON.stringify({
//         amount,userId
//       }),
//     }
//   );

//   const data = await response.json();

//   if (!response.ok) {
//     const error = new Error(
//       data?.message ||
//       "Unable to deduct credits"
//     );

//     error.status = response.status;

//     throw error;
//   }

//   return data;
// };

import dotenv from "dotenv";

dotenv.config();

export const deductCredits = async (userId, amount) => {
  const url = `${process.env.AUTH_SERVICE_URL}/credits/deduct`;

  console.log("AUTH CREDIT URL:", url);
  console.log("USER ID:", userId);
  console.log("AMOUNT:", amount);

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount,
      userId,
    }),
  });

  const text = await response.text();

  console.log("AUTH RESPONSE STATUS:", response.status);
  console.log("AUTH RESPONSE:", text);

  let data;

  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(
      `Auth service returned invalid JSON: ${text}`
    );
  }

  if (!response.ok) {
    const error = new Error(
      data?.message || "Unable to deduct credits"
    );

    error.status = response.status;
    throw error;
  }

  return data;
};