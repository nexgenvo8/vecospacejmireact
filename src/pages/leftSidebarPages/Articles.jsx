import React from "react";

const ArticleCard = ({ img, title, author }) => {
  return (
    <div className="rounded-lg overflow-hidden border shadow bg-white">

      {/* IMAGE DIV */}
      <div className="relative w-full h-60">
        <img
          src={img}
          alt="article"
          className="w-full h-full object-cover"
        />

        {/* Half Overlay */}
        <div
          className="absolute bottom-0 left-0 bg-black"
          style={{ width: "100%", height: "50%", opacity: "0.2" }}
        ></div>

        {/* TEXT */}
        <div className="absolute bottom-4 left-4 text-white z-10">
          <h2 className=" font-semibold">{title}</h2>
          <p className="text-sm mt-1">{author}</p>
        </div>
      </div>

    </div>
  );
};

const ArticlesPage = () => {
  return (
    <div className="w-full bg-gray-100">

      {/* ------------------------------------------------------- */}
      {/* HEADER SECTION (ALAG DIV) */}
      {/* ------------------------------------------------------- */}

      <div className="bg-white p-4 rounded-md flex justify-between items-center mb-5">
        <h1 className="text-xl font-semibold text-gray-800">
          Articles and Trivia
        </h1>

        <button
          className="px-4 py-2 btn-primary  rounded-md "
          style={{ width: "150px", height: "40px" }}
        >
          Write an article
        </button>
      </div>

      {/* ------------------------------------------------------- */}
      {/* ARTICLES CARDS SECTION (ALAG DIV) */}
      {/* ------------------------------------------------------- */}

      <div className="bg-white p-4 rounded-md">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <ArticleCard
            img="https://picsum.photos/600/400?random=1"
            title="The Link Between Nutrition and Productivity"
            author="by Nishank Shukla • 1 month ago"
          />

          <ArticleCard
            img="https://picsum.photos/600/400?random=2"
            title="How AI Tutors Are Changing the Learning Landscape"
            author="by Sakshi Chouhan • 12 days ago"
          />

          <ArticleCard
            img="https://picsum.photos/600/400?random=3"
            title="Sustainable Smart City"
            author="by Mohd Waseem • 2 months ago"
          />
          <ArticleCard
            img="https://picsum.photos/600/400?random=1"
            title="The Link Between Nutrition and Productivity"
            author="by Nishank Shukla • 1 month ago"
          />

          <ArticleCard
            img="https://picsum.photos/600/400?random=2"
            title="How AI Tutors Are Changing the Learning Landscape"
            author="by Sakshi Chouhan • 12 days ago"
          />

          <ArticleCard
            img="https://picsum.photos/600/400?random=3"
            title="Sustainable Smart City"
            author="by Mohd Waseem • 2 months ago"
          />
          <ArticleCard
            img="https://picsum.photos/600/400?random=1"
            title="The Link Between Nutrition and Productivity"
            author="by Nishank Shukla • 1 month ago"
          />

          <ArticleCard
            img="https://picsum.photos/600/400?random=2"
            title="How AI Tutors Are Changing the Learning Landscape"
            author="by Sakshi Chouhan • 12 days ago"
          />

          <ArticleCard
            img="https://picsum.photos/600/400?random=3"
            title="Sustainable Smart City"
            author="by Mohd Waseem • 2 months ago"
          />

        </div>
      </div>

    </div>
  );
};

export default ArticlesPage;
