/**
 * ProjectLink.jsx — link to a project's page, or straight to the project itself when it runs
 * in the browser (project.live). Those are separate static pages, so they need a full page load.
 */
import React from 'react';
import { Link } from 'react-router-dom';

export default function ProjectLink({ project, ...rest }) {
  return project.live ? <a href={project.live} {...rest} /> : <Link to={`/project/${project.slug}`} {...rest} />;
}
