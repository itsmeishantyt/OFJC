import { type CollectionEntry, getCollection } from 'astro:content';
import { byOrder } from './format';

export type DepartmentWithFaculty = {
  department: CollectionEntry<'departments'>;
  faculty: CollectionEntry<'faculty'>[];
};

/** Departments in display order, each with its teachers. */
export async function getDepartmentsWithFaculty(): Promise<DepartmentWithFaculty[]> {
  const [departments, faculty] = await Promise.all([
    getCollection('departments'),
    getCollection('faculty'),
  ]);
  return departments.sort(byOrder).map((department) => ({
    department,
    faculty: faculty.filter((f) => f.data.department.id === department.id).sort(byOrder),
  }));
}
