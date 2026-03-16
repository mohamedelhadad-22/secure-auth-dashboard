"use client";
import AuthImg from "@/components/shared/AuthImg";
import AuthTitle from "@/components/shared/AuthTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRegisterMutation } from "@/redux/apis/authApi";
import { setAuthCookie } from "@/utils/cookies";
import {
  RegisterSchemaForm,
  RegisterSchema,
} from "@/validations/register.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const Register = () => {
  const [register] = useRegisterMutation();

  const router = useRouter();

  const {
    register: RegisterForm,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterSchemaForm>({
    resolver: zodResolver(RegisterSchema),
    mode: "onChange",
  });

  const onsubmit = async (data: RegisterSchemaForm) => {
    try {
      const result = await register({
        username: data.username,
        email: data.email,
        password: data.password,
      });
      if (result.error) return toast.error(result.error.data.error.message);

      const token = result.data.jwt;
      setAuthCookie(token);
      toast.success("Sign In successfully");
      return router.push("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <AuthImg />
      <AuthTitle head={"Register"} subHead={"Create an account"} />
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onsubmit)}>
        <Input
          type="text"
          placeholder="User Name"
          {...RegisterForm("username")}
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.username?.message}</p>
        )}
        <Input
          type="email"
          placeholder="Email Address"
          {...RegisterForm("email")}
        />
        {errors.email && (
          <p className="text-red-500 text-sm">{errors.email.message}</p>
        )}
        <Input
          type="password"
          placeholder="Password"
          {...RegisterForm("password")}
        />
        {errors.password && (
          <p className="text-red-500 text-sm">{errors.password.message}</p>
        )}
        <Button
          className="w-full mt-4 cursor-pointer bg-chart-3 hover:bg-chart-4"
          disabled={isSubmitting}
          type="submit"
        >
          Register
        </Button>
      </form>
    </div>
  );
};

export default Register;
