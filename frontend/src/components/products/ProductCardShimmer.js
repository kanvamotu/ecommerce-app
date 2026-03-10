import React from "react";

function ProductCardShimmer() {
  return (
    <>
      {/* CSS inside same file */}
      <style>
        {`
          .shimmer-card {
            padding: 15px;
            border-radius: 8px;
            background: #fff;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          }

          .shimmer {
            background: linear-gradient(
              90deg,
              #eeeeee 25%,
              #dddddd 50%,
              #eeeeee 75%
            );
            background-size: 200% 100%;
            animation: shimmer 1.5s infinite;
          }

          .shimmer-image {
            height: 180px;
            border-radius: 6px;
            margin-bottom: 15px;
          }

          .shimmer-text {
            height: 15px;
            border-radius: 4px;
            margin-bottom: 10px;
          }

          .shimmer-text.small {
            width: 60%;
          }

          @keyframes shimmer {
            0% {
              background-position: -200% 0;
            }
            100% {
              background-position: 200% 0;
            }
          }
        `}
      </style>

      {/* Shimmer UI */}
      <div className="shimmer-card">
        <div className="shimmer-image shimmer"></div>
        <div className="shimmer-text shimmer"></div>
        <div className="shimmer-text small shimmer"></div>
      </div>
    </>
  );
}

export default ProductCardShimmer;