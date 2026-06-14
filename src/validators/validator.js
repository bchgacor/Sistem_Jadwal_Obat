const validator = (schema, data) => {

  const { error, value } = schema.validate(data);

  if (error) {
    return {
      error: error.details[0].message
    };
  }

  return {
    error: null,
    value
  };

};

export default validator;