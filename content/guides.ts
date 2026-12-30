/** Qo'llanmalar shu loyiha uchun noldan yozilgan. Matn ichida **qalin** yozish mumkin */
export type Check={q:string;o:string[];a:number;why:string};
export type Block=string|{ul:string[]}|{ol:string[]}|{table:string[][]}|{text:string}|{audio:string;title:string;script:[string,string][]}|{check:Check}|{go:[string,string]}|{map:true}|{note:string};
export type Guide={slug:"listening"|"reading";title:string;lead:string;min:number;sections:{id:string;h:string;b:Block[]}[]};

const listening:Guide={slug:"listening",title:"IELTS Listening guide",min:20,lead:"How the test works, what each question type asks of you and how to practise. Play the short recordings and answer the questions as you go.",sections:[
{id:"format",h:"The test in one minute",b:[
"You hear four recordings and answer 40 questions, ten for each recording. Everything is played once. The Listening test is the same for Academic and General Training.",
{table:[["Part","Who speaks","Typical situation"],["1","Two people","Everyday life: booking a course, asking about a flat"],["2","One person","Everyday life: a guide describing a place or a local service"],["3","Two to four people","Study: students planning a project, sometimes with a tutor"],["4","One person","Study: a short lecture"]]},
{ul:["The recordings take about 30 minutes.","You get a little time to read the questions before each part, and two minutes at the end to check your answers.","Speakers have different accents, including British, Australian, New Zealand and North American.","Questions follow the order of the recording. If you hear the answer to question 6, question 5 has already gone, so let it go."]},
{note:"Older books talk about ten extra minutes for copying answers onto a sheet. That was part of the paper test. IELTS is now taken on a computer, so you type each answer while you listen."}]},
{id:"prediction",h:"Use the silence before the recording",b:[
"The seconds before each part are the most useful ones in the test. Spend them deciding what you are waiting for. Imagine that these notes are on your screen:",
{table:[["Note","What you should expect"],["Evening cookery course starts on ____","A day or a date"],["Students should bring ____ and a container","A thing, probably something small from a kitchen"],["Ask for Mrs ____ at the desk","A surname, so it will be spelled out"],["Price includes all ____","A plural or uncountable noun, such as “ingredients”"]]},
"You are not guessing the answer. You are making the search smaller, so that the right word stands out when it comes.",
{ol:["Read the heading. It tells you the topic before anyone speaks.","Find words that are hard to say in another way, such as names, numbers and places. They are your landmarks.","Decide what kind of word fits each gap, and whether it is singular or plural.","Always read one question ahead. Then you will notice when the speaker has moved on."]}]},
{id:"paraphrase",h:"What you read is not what you hear",b:[
"The questions and the recording share a meaning, not the same words. If you wait for the exact words on your screen, you will usually miss the answer.",
{table:[["On your screen","In the recording"],["Parking is free","You won’t have to pay to leave your car"],["Open all year","We don’t close in the winter"],["The trip was cancelled because of the weather","The storm meant we had to call it off"],["Suitable for beginners","It doesn’t matter if you’ve never tried it before"]]},
{audio:"g-para",title:"A boat trip",script:[["Woman","The ticket covers the boat and the museum. You can get lunch on the island, but you’ll have to buy that yourself."]]},
{check:{q:"What is included in the price?",o:["The boat trip and the museum","The boat trip and lunch","The museum and lunch"],a:0,why:"“Covers” means “includes”. Lunch is mentioned, but you pay for it separately."}},
"A good habit is to change one sentence every day. Take a line from any exercise and say it in two other ways."]},
{id:"changes",h:"When the first answer is wrong",b:[
"Speakers change their minds, correct each other and turn down offers. The first number or day you hear is often there to catch you. Listen for small words that signal a change: **but**, **actually**, **instead**, **used to**, **no longer**, **it was going to be**.",
{audio:"g-change",title:"Booking a class",script:[["Woman","So that’s the Tuesday morning class, is it?"],["Man","It was going to be Tuesday, but I’ve got a meeting. Could I do Friday instead?"],["Woman","Friday’s fine. That one starts at nine fifteen."],["Man","Nine fifty?"],["Woman","No, nine fifteen. A quarter past nine."]]},
{check:{q:"Which day will the man attend?",o:["Tuesday","Friday","He has not decided"],a:1,why:"“It was going to be Tuesday, but…” cancels the first answer. He asks for Friday, and she agrees."}},
{check:{q:"What time does the class start?",o:["9.50","9.45","9.15"],a:2,why:"He hears “fifty”, she corrects him and then repeats it in another way: a quarter past nine."}},
"Type your first idea if you like, but keep listening to the same topic until the speaker clearly leaves it."]},
{id:"numbers",h:"Numbers, letters and dates",b:[
"These are the easiest marks in Part 1 and the easiest to lose. The difference between 13 and 30 is mostly stress: thir**TEEN** is strong at the end, **THIR**ty is strong at the start.",
{audio:"g-numbers",title:"Pairs of numbers",script:[["Man","Thirteen, thirty. Fifteen, fifty. Eighteen, eighty."],["Woman","The bus you want is number sixty, and it leaves from stop sixteen."]]},
{check:{q:"Which bus is it, and where does it leave from?",o:["Bus 16, stop 60","Bus 60, stop 16","Bus 60, stop 60"],a:1,why:"The stress falls on SIXty first, and then on sixTEEN."}},
"Unusual names are spelled out. Letters are easier when you learn them by sound:",
{table:[["Sound","Letters"],["as in “see”","B, C, D, E, G, P, T, V"],["as in “day”","A, H, J, K"],["as in “ten”","F, L, M, N, S, X, Z"],["as in “my”","I, Y"],["as in “you”","Q, U, W"],["on their own","O, R"]]},
{audio:"g-spell",title:"A name and a postcode",script:[["Woman","Can I take your surname?"],["Man","It’s Jevans. That’s J, E, V, A, N, S."],["Woman","And your postcode?"],["Man","B S 6, 5 T G."]]},
{check:{q:"What did he say?",o:["Gevans, BS6 5TJ","Jevans, BS6 5TG","Jivans, BS6 5TG"],a:1,why:"The pairs G and J, and E and I, are often confused. Practise them until you do not have to think."}},
{ul:["“Double L” means LL. “Oh” in a phone number means 0.","Write numbers as figures and dates in a simple form, such as 14 March.","Check the spelling of Wednesday, February and Tuesday now, not in the exam."]}]},
{id:"gap-fill",h:"Gap fill: forms, notes, tables, summaries and sentences",b:[
"These tasks look different, but the job is the same: catch a word or a number and type it in. The instruction above the task tells you how much you can write. Going over the limit loses the mark, even if the right word is in your answer.",
{table:[["Instruction","Accepted","Not accepted"],["ONE WORD ONLY","library","the library"],["ONE WORD AND/OR A NUMBER","8 weeks","8 long weeks"],["NO MORE THAN TWO WORDS","car park","a car park"]]},
{ul:["Use the words you hear. You never need to change their form.","Read the whole sentence with your answer in it. If the grammar is wrong, listen to your memory again: perhaps it was plural.","A word with a hyphen, such as “part-time”, counts as one word.","Spelling matters. A wrong letter costs the mark."]},
"In a table, the column headings tell you what kind of answer you need, and the recording moves across the rows. In a summary, read the full text first, because one gap often explains another.",
{go:["/practice?section=listening","Try it: Joining a sports centre, Part 1"]}]},
{id:"multiple-choice",h:"Multiple choice",b:[
"The speaker usually mentions every option. Hearing a word from option A proves nothing. Your task is to find out why two of the options are wrong.",
{text:"“People think I changed courses because of the money, and yes, the new one is cheaper. My old teacher was lovely, too. But I just couldn’t get there by nine every morning, so in the end I switched.”"},
{check:{q:"Why did the speaker change courses?",o:["The fees were too high","The timetable did not suit her","She did not like the teacher"],a:1,why:"Money and the teacher are both mentioned, but she says they are not the reason. “Couldn’t get there by nine” is about the timetable."}},
{ol:["Read the question itself first. Underline the word that limits it: why, first, most, now.","Reduce each option to two or three words, such as “fees”, “time”, “teacher”.","While you listen, reject options instead of looking for one that sounds familiar.","Decide when the speaker moves on. If you are not sure, choose the option you have the least evidence against."]},
{go:["/practice?section=listening","Try it: University library tour, Part 2"]}]},
{id:"matching",h:"Matching",b:[
"You have a numbered list and a box of lettered options. The numbered list follows the recording, so keep your eyes there. The options are in no useful order, so read them well before the audio starts.",
{ul:["Check the instruction. Sometimes a letter can be used more than once, and sometimes there are extra letters you will not need.","Think of another way to say each option. “Popular with families” may become “full of parents with their kids”.","In Part 3, note who says what. One student often makes a suggestion and the other one rejects it. Only the final decision counts."]}]},
{id:"maps",h:"Maps and plans",b:[
"Before the audio, find where you are standing. It is usually marked as an entrance. Then trace the paths with your eyes and notice which letters are near a landmark.",
{table:[["You hear","It means"],["just past the fountain","after it, but close"],["opposite the shop","facing it, on the other side"],["at the far end","as far from you as possible"],["take the second turning on the right","ignore the first one"],["in the bottom left-hand corner","low and to the left on the plan"]]},
{map:true},
{audio:"g-map",title:"Finding your way around the park",script:[["Woman","You’re standing at the main entrance, at the bottom of the plan. Go straight up the path until you reach the fountain in the middle. Turn right there, and the café is at the far end of that path. The toilets used to be next to the café, but they’ve moved. They’re now in the building just inside the entrance, on your left."]]},
{check:{q:"Where is the café?",o:["B","C","E"],a:1,why:"Up to the fountain, then right, to the far end of that path."}},
{check:{q:"Where are the toilets now?",o:["C","D","E"],a:1,why:"“Used to be” cancels the place near the café. They are just inside the entrance, on the left."}},
"Move the cursor or your finger along the route while you listen. If you lose the way, wait for the next landmark and start again from there."]},
{id:"lectures",h:"Following a lecture",b:[
"Part 4 is one long talk, so you need to know where you are in it. Speakers tell you with signposts.",
{table:[["Signpost","What to do"],["Let’s turn to… / Moving on…","A new topic. Look at the next question."],["What I mean by that is…","An explanation. Stay on the same question."],["But the main reason is…","The answer is probably coming."],["So, to sum up…","A last chance to check something you missed."]]},
{audio:"g-lecture",title:"Birds in the city",script:[["Man","Today I’d like to look at two reasons why some city birds sing at night. First of all, there’s light. Street lamps make it hard to tell when the day has ended. But that isn’t the whole story. The second reason, and I think the more important one, is noise. In the daytime, traffic covers their song, so they wait until it’s quiet. Right, let’s move on to what this means for the people who plan our cities."]]},
{check:{q:"Which reason does the speaker consider more important?",o:["Street lighting","Traffic noise","City planning"],a:1,why:"“The second reason, and I think the more important one, is noise.” City planning is only the next topic."}}]},
{id:"natural-speech",h:"Words that run together",b:[
"In real speech, words are joined and small words become very short. You may know every word in a sentence and still not hear it.",
{audio:"g-linked",title:"The same sentence twice: word by word, then naturally",script:[["Man","What, are, you, going, to, do, about, it."],["Man","What are you going to do about it?"],["Woman","I should have asked her about it earlier."]]},
{check:{q:"What does the woman say in the last sentence?",o:["I should ask her about it earlier.","I should have asked her about it earlier.","I shouldn’t ask her about it earlier."],a:1,why:"“Have” is reduced to a short sound that joins “should”. The meaning helps: she is talking about the past."}},
"To train this, use short pieces, not whole tests:",
{ol:["Finish an exercise here and open its transcript on the results page.","Choose one sentence that you did not catch.","Play it again without reading until you can write down every word.","Read it aloud at the same speed as the speaker."]}]},
{id:"review",h:"After each exercise",b:[
"Your score shows how you did. Your mistakes show what to do next. Give each one a reason:",
{table:[["What happened","What to practise"],["I did not know the word","Write it in a sentence and review it in two days"],["I know the word but did not hear it","Repeat that sentence until you can hear it"],["I heard it but spelled it wrong","Keep a short list of your own spelling mistakes"],["I chose something else that was mentioned","Find the word that changed the answer"],["I lost my place","Practise reading one question ahead"]]},
"A simple week: two exercises with full review, ten minutes of natural speech every day, and one set of numbers and letters. Take a full mock every two or three weeks, not every day.",
{go:["/mock","Take a full mock"]}]},
{id:"last-check",h:"The last two minutes",b:[
{ul:["Is every gap filled? A wrong answer does not lose marks, so guess.","Is any answer longer than the limit?","Does each word fit the grammar of its sentence, including plural -s?","Are names and long words spelled correctly?","In matching tasks, did you type letters and not words?"]}]}
]};

const reading:Guide={slug:"reading",title:"IELTS Reading guide",min:20,lead:"How to spend your 60 minutes, how to handle each question type and how to learn from your mistakes, with short tasks to try on the way.",sections:[
{id:"format",h:"The test in one minute",b:[
"Academic Reading has three passages and 40 questions. You have 60 minutes for everything, and each correct answer is worth one mark. Together the passages have between 2,150 and 2,750 words.",
{ul:["The topics come from books, journals, magazines and newspapers. You do not need to know the subject.","The passages usually become more difficult.","On the computer, the passage is on the left and the questions are on the right. You can highlight text and make notes.","A wrong answer does not lose marks, so never leave a question empty."]},
{note:"This guide is about the Academic test. General Training uses the same kinds of questions with shorter, more practical texts in the first sections."}]},
{id:"timing",h:"Sixty minutes, three passages",b:[
"Twenty minutes for each passage is a good average, but the last passage needs more. This plan leaves you a few minutes at the end:",
{table:[["Passage","Time","Stop when the clock shows"],["1","16 minutes","44:00"],["2","19 minutes","25:00"],["3","22 minutes","3:00"],["Check","3 minutes","0:00"]]},
{ul:["If one question takes more than about a minute and a half, choose your best guess and move on.","When your time for a passage ends, leave it. Two easy marks in passage 3 are worth more than one hard mark in passage 1.","Practise with the timer only after you understand the question types. Speed comes after method."]}]},
{id:"three-ways",h:"Three ways to read",b:[
"Good readers change speed. In the test you need three speeds:",
{table:[["Way","What you do","When"],["Skimming","Read the title, the first paragraph and the first sentence of every other paragraph","At the start, for about two minutes"],["Scanning","Run your eyes over the text and look for one thing: a name, a year, an unusual word","To find where an answer is"],["Close reading","Read two or three sentences slowly, word by word","To decide what the answer is"]]},
"Most lost time comes from close reading in the wrong place. While you skim, give each paragraph a label of two or three words, such as “early history” or “problems”. Later, the labels tell you where to look."]},
{id:"order",h:"Which questions follow the text",b:[
"This one fact saves a lot of time. When questions follow the order of the passage, the answer to question 3 is somewhere between the answers to 2 and 4.",
{table:[["Usually in order","Not in order"],["True / False / Not Given","Matching headings"],["Yes / No / Not Given","Matching information to paragraphs"],["Multiple choice","Matching people, places or dates"],["Sentence completion","Labels on a diagram"],["Sentence endings",""],["Short answers",""]]},
"Summaries are in between. The answers often come from one part of the passage, but not always in the same order as the gaps.",
"If a passage has headings to match, do them first, because they give you a map of the text. Leave matching information until last, when you already know the passage."]},
{id:"true-false",h:"True, False, Not Given",b:[
"Ask two questions, always in this order. **Does the passage talk about this exact point?** If it does not, the answer is NOT GIVEN. **If it does, does it agree?** Yes means TRUE, and the opposite means FALSE.",
{text:"The lighthouse at Cape Orren was built in 1874 to guide fishing boats. It has worked without a keeper since 1988, when an electric lamp was installed. Today it is visited mainly by walkers."},
{check:{q:"The lighthouse still has a keeper.",o:["TRUE","FALSE","NOT GIVEN"],a:1,why:"The passage talks about the keeper and says the opposite: it has worked without one since 1988."}},
{check:{q:"Most of the people who visit the lighthouse today are walkers.",o:["TRUE","FALSE","NOT GIVEN"],a:0,why:"“Visited mainly by walkers” has the same meaning."}},
{check:{q:"The lighthouse has more visitors now than it had in 1988.",o:["TRUE","FALSE","NOT GIVEN"],a:2,why:"Both visitors and 1988 are mentioned, but the numbers of visitors are never compared."}},
{ul:["Small words decide the answer: all, some, only, most, first, always, until.","Watch for comparisons and causes. The passage may mention two things without comparing or connecting them.","Do not use what you know about the topic. Only the passage counts."]},
"**Yes, No, Not Given** works in the same way, but it asks what the writer thinks. Look for opinions, such as “it is a mistake to…” or “surely”. Be careful with views that belong to other people in the text. And type YES, not TRUE.",
{go:["/practice?section=reading","Try it: The return of the tram"]}]},
{id:"matching",h:"Matching headings",b:[
"A heading covers the whole paragraph, not one detail in it. A wrong heading often repeats a word from the paragraph, and the right one often does not.",
{text:"For years, engineers tried to make the bridge stiffer. Each new beam added weight, and the extra weight made the road sink a little more. It was only when half of the steel was taken out that the movement stopped."},
{check:{q:"Which heading fits this paragraph?",o:["The rising cost of steel","A problem solved by removing material","Why bridges need regular repairs"],a:1,why:"The first heading repeats the word “steel”, but cost is never mentioned. The whole paragraph leads to one idea: taking steel out solved the problem."}},
{ol:["Read a paragraph before you look at the headings, and say its main idea in five words.","Pay attention to “but”, “however” and “only when”. The main point often comes after them.","Match the clear ones first and remove those headings from the list.","If two headings are left for one paragraph, ask which one covers every sentence."]},
{go:["/practice?section=reading","Try it: Why leaves change colour"]}]},
{id:"matching-details",h:"Matching information and people",b:[
"**Information to paragraphs.** You look for a detail, such as “an example of a failed plan” or “a reason for the delay”. The first word tells you what to find: an example, a reason, a comparison, a description. A paragraph can be used twice, or not at all.",
"**People, places or dates.** Scan for the names, because they are easy to see. Highlight every place where each name appears, then read the sentences around it. After the first mention, a full name often becomes a surname, “she” or “the researchers”.",
{ul:["Read the statement and put it into your own words before you search.","Expect different forms: “a third” for 33 per cent, or “the 1890s” for the end of the nineteenth century.","Do these questions after the ones that follow the text."]}]},
{id:"gap-fill",h:"Gap fill: sentences, summaries, tables, diagrams and short answers",b:[
"The word you need is in the passage, exactly as you should type it. The sentence around the gap is a paraphrase.",
{text:"The clay was mixed with straw, which stopped the bricks from cracking as they dried."},
{check:{q:"Adding ____ prevented damage to the bricks. (ONE WORD ONLY)",o:["clay","straw","cracking"],a:1,why:"“Mixed with” becomes “adding”, and “stopped them from cracking” becomes “prevented damage”. The thing that was added is straw."}},
{ol:["Check the limit. Hyphenated words count as one word, and going over the limit loses the mark.","Decide what fits: a noun, a verb, a number, a plural.","Find a landmark in the sentence, such as a name or a technical word, and scan for it.","Copy the word letter by letter, then read the full sentence to test the grammar."]},
"Some summaries give you a box of words. Those words are usually not in the passage, so look for the same meaning. In a diagram, start with the labels that are already there and find them in the text. For short answers, give only the information, not a full sentence."]},
{id:"multiple-choice",h:"Multiple choice",b:[
"One option is fully supported by the passage. The others are built to look possible. It helps to know how they are made:",
{table:[["Type of wrong option","How to notice it"],["True, but not an answer to this question","Read the question again after you choose"],["The same words with a different meaning","Check who did what, and when"],["Too strong","Look for always, never, all, the only"],["Half right","Every part of the option must be true"]]},
{ol:["Read the question without the options and find the place in the text.","Read those sentences and answer in your own words.","Now look at the options and choose the closest one.","Point to the words that prove it. If you cannot, look again."]}]},
{id:"sentence-endings",h:"Sentence endings",b:[
"You have the beginnings of sentences and a longer list of endings. The beginnings follow the order of the passage, so work with them and not with the endings.",
{ul:["Grammar can remove an ending, but it cannot prove one. Several endings may fit.","Find the place in the passage first. Then choose the ending with the same meaning.","Read the complete sentence once more and ask whether the passage really says this."]}]},
{id:"unknown-words",h:"Words you do not know",b:[
"Every passage has some. You do not need all of them, and you can often work out enough from the sentence.",
{text:"The path was so precipitous that several walkers turned back before they reached the top."},
{check:{q:"What does “precipitous” probably mean?",o:["beautiful","very steep","crowded"],a:1,why:"It is the reason why people gave up on the way to the top, so it describes something difficult about climbing."}},
{ul:["Look at the parts of the word: un-, re-, over-, -less, -able.","Look for a contrast. In “cheap but fragile”, the second word is something bad.","Technical terms are often explained straight after they appear.","If the word is not in a question or near an answer, skip it."]},
"To meet more academic words in context, read one article a day. Each one here comes with a word list and five questions.",
{go:["/articles","Choose an article"]}]},
{id:"review",h:"After each exercise",b:[
"Keep the passage open and go back to every wrong answer. Find the sentence that proves the right one, then write down why you missed it:",
{table:[["What happened","What to practise"],["I looked in the wrong place","Label paragraphs while you skim"],["I found the place but misunderstood it","Close reading of long sentences"],["I did not see that two phrases mean the same","Collect pairs, such as “rise” and “growth”"],["I chose TRUE instead of NOT GIVEN","Ask the first question again: is this exact point in the text?"],["I ran out of time","Set a limit for each passage and keep to it"]]},
"Your dashboard shows which question type costs you the most marks. Work on that one first for a week. Then take a mock and see what has changed.",
{go:["/dashboard","Open your dashboard"]}]},
{id:"last-check",h:"The last three minutes",b:[
{ul:["Every question has an answer.","TRUE / FALSE and YES / NO are not mixed up.","No gap is over the word limit.","Copied words are spelled as in the passage.","Matching answers are letters or numbers, as the instruction says."]}]}
]};
export const GUIDES:Guide[]=[listening,reading];
/** Savol turi -> qo'llanmadagi bo'lim */
export const GUIDE_FOR:Record<string,string>={"listening:gaps":"/guides/listening#gap-fill","listening:choice":"/guides/listening#multiple-choice","listening:match":"/guides/listening#matching","reading:gaps":"/guides/reading#gap-fill","reading:choice":"/guides/reading#multiple-choice","reading:match":"/guides/reading#matching","reading:tfng":"/guides/reading#true-false"};
