"use client";

import { LoginSchema, LoginSchemaForm } from "@/validations/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import AuthImg from "@/components/shared/AuthImg";
import AuthTitle from "@/components/shared/AuthTitle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { setAuthCookie } from "@/utils/cookies";
import { useLoginMutation } from "@/redux/apis/authApi";

const Login = () => {
  const [login] = useLoginMutation();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchemaForm>({
    resolver: zodResolver(LoginSchema),
    mode: "onChange",
  });

  const onsubmit = async (data: LoginSchemaForm) => {
    try {
      const result = await login({
        identifier: data.email,
        password: data.password,
      });
      if (result.error) return toast.error(result.error.data.error.message);

      const token = result.data.jwt;
      setAuthCookie(token);
      toast.success("Logged in successfully");
      return router.push("/");
    } catch (err) {
      console.log(err);
    }
  };
  return (
    <div>
      {/* Head */}
      <div>
        <AuthImg />
        <AuthTitle head={"Login"} subHead={"Welcome back"} />
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onsubmit)}>
          <Input
            type="email"
            placeholder="Email Address"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
          <Input
            type="password"
            placeholder="Password"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}
          <Button
            className="w-full mt-4 cursor-pointer bg-chart-3 hover:bg-chart-4"
            disabled={isSubmitting}
            type="submit"
          >
            Login
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
