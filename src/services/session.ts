import { ME } from "@/data/people";
import type { Person } from "@/types/person";

export async function getCurrentUser(): Promise<Person> {
  return ME;
}

export async function getAccountEmail(): Promise<string> {
  return "nia@hey.com";
}

export async function getWalletAddress(): Promise<string> {
  return "0x7a3f9c21b84e5d06f1a2c3b4d5e6f708192ab4e2";
}
