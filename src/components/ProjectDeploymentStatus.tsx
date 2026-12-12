import type { ProjectDeploymentStatus as DeploymentStatus } from "@/utils/ProjectData";

interface ProjectDeploymentStatusProps {
  status: DeploymentStatus;
  className?: string;
}

export default function ProjectDeploymentStatus({
  status,
  className = "",
}: ProjectDeploymentStatusProps) {
  if (status !== "inactive") return null;

  return (
    <div className={className}>
      <h3 className="text-xs font-medium tracking-[0.04em] text-slate-600">
        Currently Inactive
      </h3>
      <p className="mt-2 text-[0.6875rem] font-light leading-5 opacity-80">
        The live deployment of this project is currently inactive. You can still explore its features and functionality through the recorded demonstration video and source code.
      </p>
    </div>
  );
}
