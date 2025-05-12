export default function createQueryKey(pageName: string, searchParams?: object, variables?: object): string[] {
  const queryKey: string[] = [pageName];

  // Add the entire searchParams object as a single element if it exists and has properties
  if (searchParams && Object.keys(searchParams).length > 0) {
    Object.keys(searchParams).forEach((key: string) => {
      // Use type assertion to access properties on object type
      const value = (searchParams as Record<string, string | number>)[key];
      if (value !== null && value !== undefined) {
        queryKey.push(String(value));
      }
    });
  }

  // Add the entire variables object as a single element if it exists and has properties
  if (variables && Object.keys(variables).length > 0) {
    Object.keys(variables).forEach((key: string) => {
      // Use type assertion to access properties on object type
      const value = (variables as Record<string, string | number>)[key];
      if (value !== null && value !== undefined) {
        queryKey.push(String(value));
      }
    });
  }

  return queryKey;
}
