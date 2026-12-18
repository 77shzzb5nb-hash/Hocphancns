import ProjectDetailLayout from '../components/ProjectDetailLayout';
import { PROJECTS } from '../data/projects';

export default function Project05Page() {
  return (
    <ProjectDetailLayout
      project={PROJECTS[4]}
      index={4}
      hideHeroImage
      hideObjective
      hideProcess
      hideAttachments
      hideTools
    />
  );
}
