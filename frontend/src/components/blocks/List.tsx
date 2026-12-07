type ListProps = {
  content: {
    id: number;
    heading: {
      title: string;
    };
    items: {
      id: number;
      text: string;
    }[];
  }[];
};

export default function List({ content }: ListProps) {
  return (
    <div className="space-y-6">
      {content.map((list) => (
        <section key={list.id}>
          <h2 className="text-xl font-light mb-6">{list.heading.title}</h2>

          <ul className="mb-4 ml-6 list-disc space-y-2">
            {list.items.map((item) => (
              <li key={item.id}>{item.text}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
