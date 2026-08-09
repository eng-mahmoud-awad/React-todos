interface IProps {
msg : string
}

const ErrorMessage = ({msg} : IProps) => {
  return (
    msg ? <p className="text-sm text-red-600 ">{msg}</p> : null 
  )
}

export default ErrorMessage