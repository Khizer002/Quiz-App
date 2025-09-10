import type { resultsType } from "./types";

export async function getQuestions(difficulty:string, questions:number):Promise<resultsType[]> {
    try {
        const api:Response=await fetch(`https://opentdb.com/api.php?amount=${Number(questions)}&difficulty=${difficulty.toLowerCase()}&type=multiple`)
        if(!api.ok) throw new Error("Failed To Fetch data: ")
        const {results}=await api.json();
        return results;
      } catch (err) {
        console.error("Failed To Fetch data: ",err)
        return []
      }
}