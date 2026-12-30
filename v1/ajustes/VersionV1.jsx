import { useLocation } from "react-router-dom";
import { enV2 } from "../../src/version/rutas";
import Version from "../../src/version/Version";

const VersionV1 = () => {
  const { pathname } = useLocation();

  return (
    <>
      <div style={{ height: 64 }} />
      <Version
        actual="1.0"
        otra={`${import.meta.env.BASE_URL.replace(/v1\/?$/, "")}${enV2(pathname)}`}
      />
    </>
  );
};

export default VersionV1;
