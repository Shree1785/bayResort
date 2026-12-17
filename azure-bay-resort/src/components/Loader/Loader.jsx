import "./Loader.css";

const Loader = () => {
  return (
    <div className="loader">

      <div className="loader-content">

        <span className="loader-small">
          AZURE
        </span>

        <h1>
          Bay Resort
        </h1>

        <p>
          LUXURY RESORT
        </p>

        <div className="loading-bar">

          <div className="loading-fill"></div>

        </div>

      </div>

    </div>
  );
};

export default Loader;