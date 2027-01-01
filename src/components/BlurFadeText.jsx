export default function BlurFadeText({
  text,
  delay = 0,
  duration = 0.05,
  className = "",
}) {
  const words = text.split(" ");

  return (
    <span className={`blur-fade-text${className ? ` ${className}` : ""}`}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="blur-fade-text__word"
          style={{ animationDelay: `${delay + index * duration}s` }}
        >
          {word}
          {index < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}
