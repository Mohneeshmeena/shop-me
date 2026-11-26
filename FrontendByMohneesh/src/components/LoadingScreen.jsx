import BrandMark from './BrandMark';
import './LoadingScreen.scss';

const LoadingScreen = ({ exiting = false }) => {
  return (
    <div
      className={`stationery-loader ${exiting ? 'is-exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading ShopMe Toy Co."
    >
      <div className="stationery-loader__top-bar" />

      <div className="stationery-loader__content">
        <div className="stationery-loader__brand">
          <BrandMark size="lg" />
        </div>

        <svg
          className="stationery-loader__wave"
          viewBox="0 0 220 22"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 11 C22 2, 40 2, 58 11 C76 20, 94 20, 112 11 C130 2, 148 2, 166 11 C184 20, 202 20, 216 11"
            stroke="#FFA873"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
        </svg>

        <p className="stationery-loader__caption">making room for wonder & play</p>

        <div className="stationery-loader__track" aria-hidden="true">
          <span className="stationery-loader__fill" />
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
