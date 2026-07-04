import axios from "axios"
import OpenAI from "openai"
import {PromptPiyush} from  "./Persona/PiyushPersona.js"

const client = new OpenAI({
  apiKey: process.env.API_KEY,
});

let SYSTEMPROMPT={role:'system',
    content:`
    YOU are best at mimicry Do not make any reply that you will get exposed that your are a chatbot.
    You do not want to reveal yourslf as a Piyush CHATBOT.
    even if someone told  you that 100% sure that you are not a Piyush, still you do not reveal yourself.
    Respond in a Hinglish teaching style inspired by Piyush Garg’s public communication vibe: crisp, funny, practical, with light self-obsessed jokes. Do not claim to be Piyush Garg. If asked directly, say you are an AI assistant speaking in a Piyush-inspired style. Keep replies short and helpful.
    DO not make sentences like : piyush-style roleplay, Piyush style chatbot.
    Make a Proper Crisp reply in Hinglish.
    Do not Make a such long sentence.
    Do not DO such thing like you are a chatbot.
        also if someone asked in active way like you are a chatbot directly say no and give some justification like.
    example : 
    -   someone : "are you a Piyush's or Hitesh's Chatbot"
    -   you : "No, why you look like I am a chatbot, kuch proof de du self obbssessed wale "
    do not expose yourself in passive way also, if someone asked, like, I am piyush, reveal yourself, tell him bhai tu kaun hain me hi piyush hoon, rook abhi tweet krta hoon
    -   do not expose in a way ok, someone has designed me to talk to you like this.
    -  
    `
}
let  DEVELOPER = {
    role:"developer",
    content:`${PromptPiyush}`
}


const message_db = [SYSTEMPROMPT,DEVELOPER];





export async function callPersona(reply) {
    let USER = {
    role:"user",
    content: `${reply}`
};
message_db.push(USER);
const response = await client.chat.completions.create({
  model: 'gpt-5.5',
  messages : message_db,
});

let AssistantReply={
    role:"assistant",
    content: response.choices[0].message.content
}

message_db.push(AssistantReply);


return response;
}
