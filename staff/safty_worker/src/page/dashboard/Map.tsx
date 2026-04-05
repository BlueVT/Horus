import React from "react";

const Map: React.FC = () => {
  return (
    <div>
      <h3 className="mb-2">Incident Map</h3>
      <iframe
        className="w-100 mb-2"
        height="500"
        width="1300"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3172.4611577968996!2d-80.42586552401682!3d37.22838487215514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x884d950cb682b7f7%3A0xf37f02b2a3bb2bb6!2sVirginia%20Tech!5e0!3m2!1sen!2sus!4v1712167894567!5m2!1sen!2sus"
      ></iframe>
    </div>
  );
};

export default Map;
