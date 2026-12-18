import ProjectDetailLayout from '../components/ProjectDetailLayout';
import { PROJECTS } from '../data/projects';

export default function Project01Page() {
  return (
    <ProjectDetailLayout
      project={PROJECTS[0]}
      index={0}
      hideHeroImage
      hideObjective
      hideProcess
      hideAttachments
      hideTools
    />
  );
}
