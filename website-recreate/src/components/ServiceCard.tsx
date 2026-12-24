type ServiceType = {
  title: string;
  paragraph: string;
  buttonLabel: string;
};

const ServiceCard = (props: ServiceType) => {
  return (
    <div>
      <h2>{props.title}</h2>
      <p>{props.paragraph}</p>
      <button type="button">{props.buttonLabel}</button>
    </div>
  );
};

export default ServiceCard;
