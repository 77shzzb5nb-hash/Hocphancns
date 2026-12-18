import ProjectDetailLayout from '../components/ProjectDetailLayout';
import { PROJECTS } from '../data/projects';

export default function Project04Page() {
  return (
    <ProjectDetailLayout
      project={PROJECTS[3]}
      index={3}
      hideHeroImage
      hideObjective
      hideProcess
      hideAttachments
      hideTools
    />
  );
}
