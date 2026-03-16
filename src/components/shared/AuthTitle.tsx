interface AuthTitleProps {
  head: string;
  subHead: string;
}
const AuthTitle = ({ head, subHead }: AuthTitleProps) => {
  return (
    <div className="flex flex-col gap-2 items-center">
      <h1 className="text-2xl font-semibold capitalize">{head}</h1>
      <h3 className="text-lg text-muted-foreground capitalize">{subHead}</h3>
    </div>
  );
};

export default AuthTitle;
