import React from 'react';

const LoveLetter = () => {
  return (
    <div className="px-6 pb-16 md:px-12 md:pb-24 animate-slide-up">
      {/* Decorative Line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-christmas-red to-transparent mb-12"></div>
      
      {/* Letter Content */}
      <div className="max-w-2xl mx-auto">
        {/* Salutation */}
        <p className="font-serif text-xl md:text-2xl mb-8 tracking-wide">
          Dear <span className="highlight">Aadhya (no middle name) Deshmukh</span>,
        </p>

        {/* Letter Body */}
        <div className="space-y-6 font-sans text-sm md:text-base leading-relaxed text-gray-800">
          <p>
            To <span className="highlight">know you</span> is to <span className="highlight">love you</span>—and to love you is to <span className="highlight-green">learn from you</span>. From the history of fashion houses, to the proper strategy for making sunny-side up eggs, to all the creative ways that adults can use toys together: you take me back to school everyday. You're <span className="highlight-green">wise beyond your years</span>, except when it comes to the dangers of <span className="highlight">protein powder</span> :) and you truly know how to <span className="highlight-green">grab life by the balls</span>. I'm addicted to your <span className="highlight">playfulness</span>, inspired by your <span className="highlight-green">passion</span> for your work, and hopelessly adore the way you carry yourself each and every day. Through missed bus stops, failed trekking expeditions, and even solo hospital trips, your <span className="highlight">light burns bright</span> and refuses to be extinguished. Perhaps it's the city life that has made you this strong or like Thor's Hammer your powers were forged in the heart of a dying star. I can only hope you never learn how to harness this internal resolve and use it for extra strength in our thumb-wars and arm wrestles, because then I'll be in real trouble.
          </p>

          <p>
            This week I realized just how much the world has changed since we first met, and how we've changed along with it. As you know, I do just as much <span className="highlight">fearing</span> as I do <span className="highlight-green">dreaming</span> about the future, and this little love of ours has done nothing but intensify that affliction. Like Andy's words in the final episode of <span className="highlight">The Office</span>, I question if this time with you is my version of the <span className="highlight-green">"the good old days"</span> and if I'll know when that last old day comes. But looking through these photos I realize that the whole point is to <span className="highlight">not know</span>. It's to make so many memories with your person that you never have time to actually remember them. It's to <span className="highlight-green">live everyday like it could be the last old day</span>, but wake up each morning young and prepared for a million more. Because someday we will hit our last TMPL workout, open our final bottle of wine, and you'll even beat me in pool. But <span className="highlight">today is not that day</span>—and for that I am <span className="highlight-green">forever grateful</span>.
          </p>
        </div>

        {/* Signature */}
        <div className="mt-12 text-right">
          <p className="font-serif text-lg md:text-xl italic mb-2">
            All yours,
          </p>
          <p className="font-serif text-2xl md:text-3xl tracking-wide">
            Luke
          </p>
        </div>

        {/* Decorative Bottom Line */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-christmas-green to-transparent mt-12"></div>
        
        {/* Footer Message */}
        <div className="text-center mt-8 text-xs text-gray-500 tracking-widest uppercase">
          Christmas 2025
        </div>
      </div>
    </div>
  );
};

export default LoveLetter;
