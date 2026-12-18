import ProjectDetailLayout from '../components/ProjectDetailLayout';
import { PROJECTS } from '../data/projects';

export default function Project02Page() {
  return (
    <ProjectDetailLayout
      project={PROJECTS[1]}
      index={1}
      hideHeroImage
      hideObjective
      hideProcess
      hideAttachments
      hideTools
    />
  );
}
