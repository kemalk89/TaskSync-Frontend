import { PropsWithChildren } from "react";

type Props = {
  title: string;
};

export const CardLayout = ({ title, children }: Props & PropsWithChildren) => {
  return (
    <div className="d-flex justify-content-center">
      <div style={{ width: "500px" }}>
        <div className="card p-4">
          <h2 className="text-center">{title}</h2>
          <div className="mt-4">{children}</div>
        </div>
      </div>
    </div>
  );
};
