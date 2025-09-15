export const ContactMap = () => {
  return (
    <div className="rounded-2xl overflow-hidden shadow-lg">
      <iframe
        title="ClearFlow Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3322.4535340451916!2d18.42330031503646!3d-33.91886198064607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc676f1bb9a3ab%3A0x49e7e4c34c90a16f!2sCape%20Town%20City%20Centre!5e0!3m2!1sen!2sza!4v1692095308137!5m2!1sen!2sza"
        width="100%"
        height="350"
        allowFullScreen={true}
        loading="lazy"
        className="w-full h-[350px] border-0"
      ></iframe>
    </div>
  );
};
