import "./Logo.css";

export default function Logo() {
  return (
    <div className="logo">
      <span className="logo-mark" aria-hidden="true">
        <i style={{ height: 10 }} />
        <i style={{ height: 18 }} />
        <i style={{ height: 13 }} />
        <i style={{ height: 7 }} />
      </span>
      Groove
    </div>
  );
}
