const quotes = [
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
  "Doubt kills more dreams than failure ever will.",
  "Work hard in silence, let success make the noise.",
  "Small steps every day lead to big results.",
  "Discipline beats motivation every time.",
  "You don't have to be great to start, but you have to start to be great.",
  "Dream big. Start small. Act now.",
  "The future belongs to those who believe in the beauty of their dreams.",
  "Push yourself because no one else is going to do it for you.",
  "Do it now. Sometimes 'later' becomes 'never'.",
  "Every accomplishment starts with the decision to try.",
  "When you feel like quitting, think about why you started.",
  "Failure is the opportunity to begin again, this time more intelligently.",
  "If it doesn't challenge you, it won't change you.",
  "The best view comes after the hardest climb.",
  "The secret of getting ahead is getting started.",
  "Your only limit is your mind.",
  "Hard work beats talent when talent doesn’t work hard.",
  "Consistency is harder when no one is watching, but that's what makes it real.",
  "Grow through what you go through."
];

const button = document.querySelector("button");//single button
const quote = document.querySelector('h1');
//event listener
button.addEventListener('click',()=>{
  const index= Math.floor(Math.random()*20);

  quote.textContent = quotes[index];
})