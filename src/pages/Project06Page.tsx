import ProjectDetailLayout from '../components/ProjectDetailLayout';
import { PROJECTS } from '../data/projects';

export default function Project06Page() {
  return (
    <ProjectDetailLayout
      project={PROJECTS[5]}
      index={5}
      hideHeroImage
      hideObjective
      hideProcess
      hideAttachments
      hideTools
    />
  );
}
