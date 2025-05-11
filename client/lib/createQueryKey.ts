export default function createQueryKey(
  pageName: string,
  searchParams?: Record<string, string | number>,
  variables?: Record<string, string | number>
): (string | Record<string, string | number>)[] {
  const queryKey: (string | Record<string, string | number>)[] = [pageName];

  // Add the entire searchParams object as a single element if it exists and has properties
  if (searchParams && Object.keys(searchParams).length > 0) {
    queryKey.push(searchParams);
  }

  // Add the entire variables object as a single element if it exists and has properties
  if (variables && Object.keys(variables).length > 0) {
    queryKey.push(variables);
  }

  return queryKey;
}
