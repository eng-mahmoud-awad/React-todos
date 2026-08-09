import { type ILoginInput, type IRegisterInput } from "../interfaces";

export const REGISTER_FORM: IRegisterInput[] = [
    {
    name: "firstName",
    placeholder: "First Name",
    type: "text",
    validation: {
      required: true,
      minLength: 2,
    },
  },
  {
    name: "lastName",
    placeholder: "Last Name",
    type: "text",
    validation: {
      required: true,
      minLength: 2,
    },
  },
  {
    name: "username",
    placeholder: "Username",
    type: "text",
    validation: {
      required: true,
      minLength: 5,
    },
  },
  
  {
    name: "email",
    placeholder: "Email",
    type: "email",
    validation: {
      required: true,
      pattern: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
    },
  },
  {
    name: "password",
    placeholder: "Password",
    type: "password",
    validation: {
      required: true,
      minLength: 6,
    },
  },
];

export const LOGIN_FORM: ILoginInput[] = [
  {
    name: "identifier",
    placeholder: "Email",
    type: "email",
    validation: {
      required: true,
      pattern: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
    },
  },
  {
    name: "password",
    placeholder: "Password",
    type: "password",
    validation: {
      required: true,
      minLength: 6,
    },
  },
];
